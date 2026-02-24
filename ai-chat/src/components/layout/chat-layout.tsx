"use client";

import { useState } from "react";
import { Sidebar, SidebarToggle } from "./sidebar";

interface Conversation {
  id: string;
  title: string;
  updatedAt: Date;
}

interface ChatLayoutProps {
  children: React.ReactNode;
  conversations?: Conversation[];
}

export function ChatLayout({ children, conversations = [] }: ChatLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        conversations={conversations}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(false)}
      />
      <main className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-14 items-center border-b px-4 md:hidden">
          <SidebarToggle onClick={() => setSidebarOpen(true)} />
        </header>
        <div className="flex-1 overflow-hidden">{children}</div>
      </main>
    </div>
  );
}
