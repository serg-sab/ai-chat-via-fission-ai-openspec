import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { ChatLayout } from "@/components/layout/chat-layout";
import { ChatInterface } from "@/components/chat/chat-interface";

export default async function Home() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const conversations = await prisma.conversation.findMany({
    where: {
      userId: session.user.id,
      deletedAt: null,
    },
    orderBy: {
      updatedAt: "desc",
    },
    select: {
      id: true,
      title: true,
      updatedAt: true,
    },
  });

  return (
    <ChatLayout conversations={conversations}>
      <ChatInterface />
    </ChatLayout>
  );
}
