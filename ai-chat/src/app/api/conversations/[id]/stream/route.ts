import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { defaultProvider } from "@/lib/llm";
import { SYSTEM_PROMPT, DEFAULT_MODEL } from "@/lib/llm/config";
import { formatMessagesForContext } from "@/lib/llm/context";
import { Message } from "@/lib/llm/types";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  const { id } = await params;

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const content = body.content;

  if (!content || typeof content !== "string") {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }

  const conversation = await prisma.conversation.findFirst({
    where: {
      id,
      userId: session.user.id,
      deletedAt: null,
    },
  });

  if (!conversation) {
    return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
  }

  await prisma.message.create({
    data: {
      conversationId: id,
      role: "user",
      content,
    },
  });

  const previousMessages = await prisma.message.findMany({
    where: { conversationId: id },
    orderBy: { createdAt: "asc" },
  });

  const messagesForLLM: Message[] = previousMessages.map((m: { role: string; content: string }) => ({
    role: m.role as "user" | "assistant" | "system",
    content: m.content,
  }));

  const truncatedMessages = formatMessagesForContext(
    messagesForLLM,
    SYSTEM_PROMPT,
    DEFAULT_MODEL
  );

  const startTime = Date.now();
  
  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();
  const encoder = new TextEncoder();

  (async () => {
    try {
      const result = await defaultProvider.streamChat(
        truncatedMessages,
        {
          onToken: async (token) => {
            await writer.write(
              encoder.encode(`data: ${JSON.stringify({ token })}\n\n`)
            );
          },
        },
        {
          systemPrompt: SYSTEM_PROMPT,
          model: DEFAULT_MODEL,
        }
      );

      const latencyMs = Date.now() - startTime;
      const assistantMessage = await prisma.message.create({
        data: {
          conversationId: id,
          role: "assistant",
          content: result.content,
          metadata: {
            model: DEFAULT_MODEL,
            inputTokens: result.inputTokens,
            outputTokens: result.outputTokens,
            latencyMs,
          },
        },
      });

      const isFirstResponse = previousMessages.filter(
        (m: { role: string }) => m.role === "assistant"
      ).length === 0;

      if (isFirstResponse && result.content.length > 0) {
        const title = result.content.slice(0, 50).trim() + (result.content.length > 50 ? "..." : "");
        await prisma.conversation.update({
          where: { id },
          data: { title, updatedAt: new Date() },
        });
      } else {
        await prisma.conversation.update({
          where: { id },
          data: { updatedAt: new Date() },
        });
      }

      await writer.write(
        encoder.encode(
          `data: ${JSON.stringify({ done: true, messageId: assistantMessage.id })}\n\n`
        )
      );
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      await writer.write(
        encoder.encode(`data: ${JSON.stringify({ error: errorMessage })}\n\n`)
      );
    } finally {
      await writer.close();
    }
  })();

  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
