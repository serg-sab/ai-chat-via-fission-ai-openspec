import { Message } from "./types";
import { getContextLimit } from "./config";

export function truncateMessages(
  messages: Message[],
  model: string,
  maxOutputTokens: number = 4096
): Message[] {
  const contextLimit = getContextLimit(model);
  const availableTokens = contextLimit - maxOutputTokens;

  let totalTokens = 0;
  const result: Message[] = [];

  for (let i = messages.length - 1; i >= 0; i--) {
    const message = messages[i];
    const messageTokens = estimateTokens(message.content);

    if (totalTokens + messageTokens > availableTokens) {
      break;
    }

    totalTokens += messageTokens;
    result.unshift(message);
  }

  return result;
}

export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

export function formatMessagesForContext(
  messages: Message[],
  systemPrompt: string,
  model: string
): Message[] {
  const systemTokens = estimateTokens(systemPrompt);
  const contextLimit = getContextLimit(model);
  const availableForMessages = contextLimit - systemTokens - 4096;

  let totalTokens = 0;
  const truncated: Message[] = [];

  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    const tokens = estimateTokens(msg.content);

    if (totalTokens + tokens > availableForMessages) {
      break;
    }

    totalTokens += tokens;
    truncated.unshift(msg);
  }

  return truncated;
}
