import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface ModerationResult {
  flagged: boolean;
  categories: string[];
  message?: string;
}

export async function moderateContent(content: string): Promise<ModerationResult> {
  try {
    const response = await openai.moderations.create({
      input: content,
    });

    const result = response.results[0];
    
    if (!result.flagged) {
      return { flagged: false, categories: [] };
    }

    const flaggedCategories = Object.entries(result.categories)
      .filter(([, flagged]) => flagged)
      .map(([category]) => category);

    return {
      flagged: true,
      categories: flaggedCategories,
      message: getModerationMessage(flaggedCategories),
    };
  } catch (error) {
    console.error("Moderation API error:", error);
    return { flagged: false, categories: [] };
  }
}

function getModerationMessage(categories: string[]): string {
  const categoryMessages: Record<string, string> = {
    hate: "content that expresses hate",
    "hate/threatening": "hateful content with threats",
    harassment: "harassing content",
    "harassment/threatening": "harassing content with threats",
    "self-harm": "content related to self-harm",
    "self-harm/intent": "content expressing intent to self-harm",
    "self-harm/instructions": "instructions for self-harm",
    sexual: "sexual content",
    "sexual/minors": "sexual content involving minors",
    violence: "violent content",
    "violence/graphic": "graphic violent content",
  };

  const messages = categories
    .map((cat) => categoryMessages[cat] || cat)
    .join(", ");

  return `I can't help with that request as it contains ${messages}. Please try a different topic.`;
}

export const SAFE_REFUSAL_MESSAGE =
  "I'm sorry, but I can't help with that request. Please try asking something else.";

export const INPUT_BLOCKED_MESSAGE =
  "Your message was blocked because it may contain content that violates our usage policies. Please rephrase your request.";
