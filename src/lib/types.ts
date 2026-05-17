export type ReviewCategory =
  | "bugs"
  | "security"
  | "performance"
  | "bestPractices"
  | "lineSuggestions";

export interface ReviewItem {
  line?: number;
  title: string;
  description: string;
  suggestion: string;
}

export interface LineSuggestion {
  line: number;
  original: string;
  suggested: string;
  reason: string;
}

export interface CodeReviewResult {
  bugs: ReviewItem[];
  security: ReviewItem[];
  performance: ReviewItem[];
  bestPractices: ReviewItem[];
  lineSuggestions: LineSuggestion[];
  summary?: string;
}

export interface ReviewRequest {
  code: string;
  language: string;
}

export const LANGUAGES = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "csharp", label: "C#" },
  { value: "java", label: "Java" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "php", label: "PHP" },
  { value: "ruby", label: "Ruby" },
  { value: "sql", label: "SQL" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
] as const;
