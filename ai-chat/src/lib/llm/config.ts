export const SYSTEM_PROMPT =
  process.env.SYSTEM_PROMPT ||
  "You are a helpful AI assistant. Be concise, accurate, and helpful.";

export const DEFAULT_MODEL = process.env.DEFAULT_MODEL || "gpt-4o-mini";

export const MODEL_CONTEXT_LIMITS: Record<string, number> = {
  "gpt-4o": 128000,
  "gpt-4o-mini": 128000,
  "gpt-4-turbo": 128000,
  "gpt-4": 8192,
  "gpt-3.5-turbo": 16385,
};

export const MAX_OUTPUT_TOKENS = 4096;

export const TOKEN_BUDGET_PER_USER_PER_DAY = 100000;

export function getContextLimit(model: string): number {
  return MODEL_CONTEXT_LIMITS[model] || 8192;
}
