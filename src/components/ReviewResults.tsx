"use client";

import { CategorySection } from "./CategorySection";
import { LineSuggestionsSection } from "./LineSuggestionsSection";
import type { CodeReviewResult } from "@/lib/types";

interface ReviewResultsProps {
  result: CodeReviewResult | null;
  loading: boolean;
  error: string | null;
}

export function ReviewResults({ result, loading, error }: ReviewResultsProps) {
  if (loading) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-400">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-600 border-t-sky-400" />
        <p className="text-sm">Analyzing your code with Claude…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-300">
        <p className="font-medium">Review failed</p>
        <p className="mt-1 text-sm text-red-300/80">{error}</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-6 text-center text-slate-500">
        <p className="text-lg font-medium text-slate-400">No review yet</p>
        <p className="mt-2 max-w-sm text-sm">
          Paste your code on the left, choose a language, and click Review Code
          to get AI-powered feedback.
        </p>
      </div>
    );
  }

  const totalIssues =
    result.bugs.length +
    result.security.length +
    result.performance.length +
    result.bestPractices.length;

  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto pr-1">
      {result.summary && (
        <div className="rounded-lg border border-slate-700/80 bg-slate-800/40 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Summary
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">
            {result.summary}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {totalIssues} issue{totalIssues === 1 ? "" : "s"} across categories
          </p>
        </div>
      )}

      <CategorySection title="Bugs" variant="danger" items={result.bugs} />
      <CategorySection title="Security" variant="danger" items={result.security} />
      <CategorySection
        title="Performance"
        variant="warning"
        items={result.performance}
      />
      <CategorySection
        title="Best practices"
        variant="info"
        items={result.bestPractices}
      />
      <LineSuggestionsSection items={result.lineSuggestions} />
    </div>
  );
}
