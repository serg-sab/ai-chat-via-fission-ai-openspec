import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ChatLayout } from "@/components/layout/chat-layout";
import { redirect } from "next/navigation";

export default async function ChatRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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

  return <ChatLayout conversations={conversations}>{children}</ChatLayout>;
}
