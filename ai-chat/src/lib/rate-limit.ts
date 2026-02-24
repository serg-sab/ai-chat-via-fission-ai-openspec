import { ratelimit } from "./redis";
import { headers } from "next/headers";

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

export async function checkRateLimit(
  userId?: string,
  isAuthenticated: boolean = false
): Promise<RateLimitResult> {
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for")?.split(",")[0] || 
             headersList.get("x-real-ip") || 
             "unknown";

  const ipResult = await ratelimit.ip.limit(ip);
  
  if (!ipResult.success) {
    return {
      success: false,
      limit: ipResult.limit,
      remaining: ipResult.remaining,
      reset: ipResult.reset,
    };
  }

  if (isAuthenticated && userId) {
    const userResult = await ratelimit.authenticated.limit(userId);
    return {
      success: userResult.success,
      limit: userResult.limit,
      remaining: userResult.remaining,
      reset: userResult.reset,
    };
  }

  const anonResult = await ratelimit.anonymous.limit(ip);
  return {
    success: anonResult.success,
    limit: anonResult.limit,
    remaining: anonResult.remaining,
    reset: anonResult.reset,
  };
}

export function getRateLimitHeaders(result: RateLimitResult): Record<string, string> {
  return {
    "X-RateLimit-Limit": result.limit.toString(),
    "X-RateLimit-Remaining": result.remaining.toString(),
    "X-RateLimit-Reset": result.reset.toString(),
    "Retry-After": result.success ? "0" : Math.ceil((result.reset - Date.now()) / 1000).toString(),
  };
}

export function createRateLimitResponse(result: RateLimitResult): Response {
  const retryAfter = Math.ceil((result.reset - Date.now()) / 1000);
  
  return new Response(
    JSON.stringify({
      error: "Too many requests",
      message: `Rate limit exceeded. Please try again in ${retryAfter} seconds.`,
      retryAfter,
    }),
    {
      status: 429,
      headers: {
        "Content-Type": "application/json",
        ...getRateLimitHeaders(result),
      },
    }
  );
}
