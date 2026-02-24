export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface StreamCallbacks {
  onToken?: (token: string) => void;
  onComplete?: (fullText: string) => void;
  onError?: (error: Error) => void;
}

export interface CompletionOptions {
  model?: string;
  maxTokens?: number;
  temperature?: number;
  systemPrompt?: string;
}

export interface CompletionResult {
  content: string;
  model: string;
  inputTokens: number;
  outputTokens: number;
  latencyMs: number;
}

export interface LLMProvider {
  name: string;
  chat(messages: Message[], options?: CompletionOptions): Promise<CompletionResult>;
  streamChat(
    messages: Message[],
    callbacks: StreamCallbacks,
    options?: CompletionOptions,
    signal?: AbortSignal
  ): Promise<CompletionResult>;
  countTokens(text: string): number;
}
