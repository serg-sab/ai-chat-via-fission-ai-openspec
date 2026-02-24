import OpenAI from "openai";
import {
  LLMProvider,
  Message,
  StreamCallbacks,
  CompletionOptions,
  CompletionResult,
} from "./types";

const DEFAULT_MODEL = process.env.DEFAULT_MODEL || "gpt-4o-mini";
const MAX_RETRIES = 3;
const INITIAL_RETRY_DELAY = 1000;

export class OpenAIProvider implements LLMProvider {
  name = "openai";
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  private async withRetry<T>(
    fn: () => Promise<T>,
    retries = MAX_RETRIES
  ): Promise<T> {
    let lastError: Error | null = null;
    let delay = INITIAL_RETRY_DELAY;

    for (let i = 0; i < retries; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as Error;
        
        if (error instanceof OpenAI.APIError) {
          if (error.status === 429) {
            await new Promise((resolve) => setTimeout(resolve, delay));
            delay *= 2;
            continue;
          }
          if (error.status >= 500) {
            await new Promise((resolve) => setTimeout(resolve, delay));
            delay *= 2;
            continue;
          }
        }
        throw error;
      }
    }
    throw lastError;
  }

  async chat(
    messages: Message[],
    options?: CompletionOptions
  ): Promise<CompletionResult> {
    const startTime = Date.now();
    const model = options?.model || DEFAULT_MODEL;

    const systemMessages: OpenAI.Chat.ChatCompletionMessageParam[] =
      options?.systemPrompt
        ? [{ role: "system", content: options.systemPrompt }]
        : [];

    const response = await this.withRetry(() =>
      this.client.chat.completions.create({
        model,
        messages: [
          ...systemMessages,
          ...messages.map((m) => ({
            role: m.role as "user" | "assistant" | "system",
            content: m.content,
          })),
        ],
        max_tokens: options?.maxTokens,
        temperature: options?.temperature ?? 0.7,
      })
    );

    return {
      content: response.choices[0]?.message?.content || "",
      model: response.model,
      inputTokens: response.usage?.prompt_tokens || 0,
      outputTokens: response.usage?.completion_tokens || 0,
      latencyMs: Date.now() - startTime,
    };
  }

  async streamChat(
    messages: Message[],
    callbacks: StreamCallbacks,
    options?: CompletionOptions,
    signal?: AbortSignal
  ): Promise<CompletionResult> {
    const startTime = Date.now();
    const model = options?.model || DEFAULT_MODEL;
    let fullText = "";
    let inputTokens = 0;
    let outputTokens = 0;

    const systemMessages: OpenAI.Chat.ChatCompletionMessageParam[] =
      options?.systemPrompt
        ? [{ role: "system", content: options.systemPrompt }]
        : [];

    try {
      const stream = await this.withRetry(() =>
        this.client.chat.completions.create({
          model,
          messages: [
            ...systemMessages,
            ...messages.map((m) => ({
              role: m.role as "user" | "assistant" | "system",
              content: m.content,
            })),
          ],
          max_tokens: options?.maxTokens,
          temperature: options?.temperature ?? 0.7,
          stream: true,
          stream_options: { include_usage: true },
        })
      );

      for await (const chunk of stream) {
        if (signal?.aborted) {
          break;
        }

        const content = chunk.choices[0]?.delta?.content;
        if (content) {
          fullText += content;
          callbacks.onToken?.(content);
        }

        if (chunk.usage) {
          inputTokens = chunk.usage.prompt_tokens;
          outputTokens = chunk.usage.completion_tokens;
        }
      }

      callbacks.onComplete?.(fullText);

      return {
        content: fullText,
        model,
        inputTokens,
        outputTokens,
        latencyMs: Date.now() - startTime,
      };
    } catch (error) {
      callbacks.onError?.(error as Error);
      throw error;
    }
  }

  countTokens(text: string): number {
    return Math.ceil(text.length / 4);
  }
}
