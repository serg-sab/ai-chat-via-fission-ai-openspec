import { NextRequest } from "next/server";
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
    return new Response("Unauthorized", { status: 401 });
  }

  const { content } = await request.json();

  if (!content || typeof content !== "string") {
    return new Response("Content is required", { status: 400 });
  }

  const conversation = await prisma.conversation.findFirst({
    where: {
      id,
      userId: session.user.id,
      deletedAt: null,
    },
  });

  if (!conversation) {
    return new Response("Conversation not found", { status: 404 });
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

  const encoder = new TextEncoder();
  let fullContent = "";

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const result = await defaultProvider.streamChat(
          truncatedMessages,
          {
            onToken: (token) => {
              fullContent += token;
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ token })}\n\n`)
              );
            },
            onComplete: async () => {
              const assistantMessage = await prisma.message.create({
                data: {
                  conversationId: id,
                  role: "assistant",
                  content: fullContent,
                  metadata: {
                    model: DEFAULT_MODEL,
                    inputTokens: result.inputTokens,
                    outputTokens: result.outputTokens,
                    latencyMs: result.latencyMs,
                  },
                },
              });

              const isFirstResponse = previousMessages.filter(
                (m: { role: string }) => m.role === "assistant"
              ).length === 0;

              if (isFirstResponse && fullContent.length > 0) {
                const title = fullContent.slice(0, 50).trim() + (fullContent.length > 50 ? "..." : "");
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

              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({ done: true, messageId: assistantMessage.id })}\n\n`
                )
              );
              controller.close();
            },
            onError: (error) => {
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({ error: error.message })}\n\n`
                )
              );
              controller.close();
            },
          },
          {
            systemPrompt: SYSTEM_PROMPT,
            model: DEFAULT_MODEL,
          },
          request.signal
        );
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ error: errorMessage })}\n\n`)
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
