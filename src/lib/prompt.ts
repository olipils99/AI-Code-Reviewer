export function buildReviewPrompt(code: string, language: string): string {
  return `You are an expert code reviewer. Analyze the following ${language} code thoroughly.

Return ONLY valid JSON (no markdown fences, no commentary) matching this exact schema:
{
  "summary": "Brief overall assessment (1-2 sentences)",
  "bugs": [{ "line": number or null, "title": "string", "description": "string", "suggestion": "string" }],
  "security": [{ "line": number or null, "title": "string", "description": "string", "suggestion": "string" }],
  "performance": [{ "line": number or null, "title": "string", "description": "string", "suggestion": "string" }],
  "bestPractices": [{ "line": number or null, "title": "string", "description": "string", "suggestion": "string" }],
  "lineSuggestions": [{ "line": number, "original": "snippet", "suggested": "improved code", "reason": "string" }]
}

Rules:
- Reference specific line numbers when possible (1-based).
- If a category has no findings, use an empty array [].
- Be concrete and actionable; include fix suggestions in the "suggestion" field.
- For lineSuggestions, quote the actual problematic line(s) from the code.

<code language="${language}">
${code}
</code>`;
}
