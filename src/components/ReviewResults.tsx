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
    return <p className="text-sm text-slate-400">Analyzing your code…</p>;
  }

  if (error) {
    return <p className="text-sm text-red-400">{error}</p>;
  }

  if (!result) {
    return (
      <p className="text-sm text-slate-500">
        Submit code to see analysis results.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3 overflow-y-auto">
      {result.summary && (
        <p className="rounded border border-slate-700 bg-slate-800/40 p-3 text-sm text-slate-300">
          {result.summary}
        </p>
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
