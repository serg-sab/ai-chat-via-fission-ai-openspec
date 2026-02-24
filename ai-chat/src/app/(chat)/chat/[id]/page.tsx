import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ChatInterface } from "@/components/chat/chat-interface";
import { redirect, notFound } from "next/navigation";

interface ChatPageProps {
  params: Promise<{ id: string }>;
}

export default async function ChatPage({ params }: ChatPageProps) {
  const session = await auth();
  const { id } = await params;

  if (!session?.user) {
    redirect("/login");
  }

  const conversation = await prisma.conversation.findFirst({
    where: {
      id,
      userId: session.user.id,
      deletedAt: null,
    },
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          role: true,
          content: true,
        },
      },
    },
  });

  if (!conversation) {
    notFound();
  }

  const messages = conversation.messages.map((m) => ({
    id: m.id,
    role: m.role as "user" | "assistant",
    content: m.content,
  }));

  return <ChatInterface conversationId={id} initialMessages={messages} />;
}
