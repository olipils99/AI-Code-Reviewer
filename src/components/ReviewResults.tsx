"use client";

import { CategorySection } from "./CategorySection";
import type { CodeReviewResult } from "@/lib/types";

interface ReviewResultsProps {
  result: CodeReviewResult | null;
  loading: boolean;
  error: string | null;
}

export function ReviewResults({ result, loading, error }: ReviewResultsProps) {
  if (loading) {
    return <p className="text-sm text-gray-500">Analyzing your code…</p>;
  }

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>;
  }

  if (!result) {
    return (
      <p className="text-sm text-gray-500">
        Submit code to see analysis results.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3 overflow-y-auto">
      {result.summary && (
        <p className="rounded border border-gray-200 bg-gray-50 p-3 text-sm">
          {result.summary}
        </p>
      )}
      <CategorySection title="Bugs" items={result.bugs} />
      <CategorySection title="Security" items={result.security} />
      <CategorySection title="Performance" items={result.performance} />
      <CategorySection title="Best practices" items={result.bestPractices} />
    </div>
  );
}
