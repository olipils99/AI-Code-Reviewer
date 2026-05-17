import type { CodeReviewResult } from "./types";

const EMPTY_RESULT: CodeReviewResult = {
  bugs: [],
  security: [],
  performance: [],
  bestPractices: [],
  lineSuggestions: [],
};

export function parseReviewResponse(text: string): CodeReviewResult {
  const trimmed = text.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Could not parse review response as JSON.");
  }

  const parsed = JSON.parse(jsonMatch[0]) as Partial<CodeReviewResult>;

  return {
    summary: typeof parsed.summary === "string" ? parsed.summary : undefined,
    bugs: Array.isArray(parsed.bugs) ? parsed.bugs : [],
    security: Array.isArray(parsed.security) ? parsed.security : [],
    performance: Array.isArray(parsed.performance) ? parsed.performance : [],
    bestPractices: Array.isArray(parsed.bestPractices)
      ? parsed.bestPractices
      : [],
    lineSuggestions: Array.isArray(parsed.lineSuggestions)
      ? parsed.lineSuggestions
      : [],
  };
}

export function emptyReviewResult(): CodeReviewResult {
  return { ...EMPTY_RESULT };
}
