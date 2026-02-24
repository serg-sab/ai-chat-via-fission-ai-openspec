"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { MessageBubble } from "./message-bubble";
import { MessageComposer } from "./message-composer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { ArrowDown, Loader2 } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatInterfaceProps {
  conversationId?: string;
  initialMessages?: Message[];
}

export function ChatInterface({
  conversationId: initialConversationId,
  initialMessages = [],
}: ChatInterfaceProps) {
  const router = useRouter();
  const [conversationId, setConversationId] = useState(initialConversationId);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [autoScroll, setAutoScroll] = useState(true);

  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, []);

  useEffect(() => {
    if (autoScroll) {
      scrollToBottom();
    }
  }, [messages, streamingContent, autoScroll, scrollToBottom]);

  const handleScroll = useCallback(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      if (scrollContainer) {
        const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
        const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
        setShowScrollButton(!isNearBottom);
        setAutoScroll(isNearBottom);
      }
    }
  }, []);

  useEffect(() => {
    const scrollContainer = scrollAreaRef.current?.querySelector(
      "[data-radix-scroll-area-viewport]"
    );
    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
      return () => scrollContainer.removeEventListener("scroll", handleScroll);
    }
  }, [handleScroll]);

  const createConversation = async (): Promise<string> => {
    const response = await fetch("/api/conversations", {
      method: "POST",
    });
    const data = await response.json();
    return data.id;
  };

  const handleSend = async (content: string) => {
    let currentConversationId = conversationId;

    if (!currentConversationId) {
      currentConversationId = await createConversation();
      setConversationId(currentConversationId);
      router.push(`/chat/${currentConversationId}`);
    }

    const userMessage: Message = {
      id: `temp-${Date.now()}`,
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setStreamingContent("");
    setAutoScroll(true);

    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch(
        `/api/conversations/${currentConversationId}/stream`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content }),
          signal: abortControllerRef.current.signal,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));

                if (data.token) {
                  fullContent += data.token;
                  setStreamingContent(fullContent);
                }

                if (data.done) {
                  setMessages((prev) => [
                    ...prev,
                    {
                      id: data.messageId,
                      role: "assistant",
                      content: fullContent,
                    },
                  ]);
                  setStreamingContent("");
                }

                if (data.error) {
                  console.error("Stream error:", data.error);
                }
              } catch {
                // Ignore parse errors for incomplete chunks
              }
            }
          }
        }
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        console.error("Error sending message:", error);
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
      router.refresh();
    }
  };

  const handleStop = () => {
    abortControllerRef.current?.abort();
    if (streamingContent) {
      setMessages((prev) => [
        ...prev,
        {
          id: `stopped-${Date.now()}`,
          role: "assistant",
          content: streamingContent + " [stopped]",
        },
      ]);
      setStreamingContent("");
    }
    setIsLoading(false);
  };

  const handleRegenerate = async () => {
    if (messages.length < 2) return;

    const lastUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user");
    if (!lastUserMessage) return;

    setMessages((prev) => prev.slice(0, -1));
    await handleSend(lastUserMessage.content);
  };

  return (
    <div className="flex h-full flex-col">
      <ScrollArea ref={scrollAreaRef} className="flex-1">
        <div className="mx-auto max-w-3xl">
          {messages.length === 0 && !streamingContent ? (
            <div className="flex h-[60vh] items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl font-semibold">How can I help you today?</h2>
                <p className="mt-2 text-muted-foreground">
                  Start a conversation by typing a message below.
                </p>
              </div>
            </div>
          ) : (
            <>
              {messages.map((message, index) => (
                <MessageBubble
                  key={message.id}
                  role={message.role}
                  content={message.content}
                  onRegenerate={
                    message.role === "assistant" &&
                    index === messages.length - 1 &&
                    !isLoading
                      ? handleRegenerate
                      : undefined
                  }
                />
              ))}
              {streamingContent && (
                <MessageBubble
                  role="assistant"
                  content={streamingContent}
                  isStreaming
                />
              )}
              {isLoading && !streamingContent && (
                <div className="flex items-center gap-2 px-4 py-6">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm text-muted-foreground">
                    Thinking...
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </ScrollArea>

      {showScrollButton && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setAutoScroll(true);
              scrollToBottom();
            }}
            className="shadow-lg"
          >
            <ArrowDown className="mr-1 h-4 w-4" />
            Jump to latest
          </Button>
        </div>
      )}

      <MessageComposer
        onSend={handleSend}
        onStop={handleStop}
        isLoading={isLoading}
      />
    </div>
  );
}
