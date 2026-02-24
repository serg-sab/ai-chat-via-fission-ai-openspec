import { LLMProvider } from "./types";
import { OpenAIProvider } from "./openai-provider";

export * from "./types";
export { OpenAIProvider } from "./openai-provider";

const providers: Record<string, LLMProvider> = {
  openai: new OpenAIProvider(),
};

export function getProvider(name: string = "openai"): LLMProvider {
  const provider = providers[name];
  if (!provider) {
    throw new Error(`Unknown LLM provider: ${name}`);
  }
  return provider;
}

export const defaultProvider = getProvider("openai");
