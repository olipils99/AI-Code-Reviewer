"use client";

import { useState } from "react";
import type { ReviewItem } from "@/lib/types";

interface CategorySectionProps {
  title: string;
  items: ReviewItem[];
  defaultOpen?: boolean;
}

export function CategorySection({
  title,
  items,
  defaultOpen = true,
}: CategorySectionProps) {
  const [open, setOpen] = useState(defaultOpen && items.length > 0);

  return (
    <section className="overflow-hidden rounded-lg border border-gray-300 bg-gray-50">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between bg-gray-100 px-4 py-3 text-left font-semibold"
      >
        <span>
          {title} ({items.length})
        </span>
        <span>{open ? "−" : "+"}</span>
      </button>

      {open && (
        <div className="divide-y border-t border-gray-200">
          {items.length === 0 ? (
            <p className="px-4 py-3 text-sm text-gray-500">
              No issues found in this category.
            </p>
          ) : (
            items.map((item, i) => (
              <article key={`${item.title}-${i}`} className="px-4 py-3">
                <h4 className="font-medium">{item.title}</h4>
                {item.line != null && (
                  <p className="text-xs text-gray-500">Line {item.line}</p>
                )}
                <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                <p className="mt-2 font-mono text-sm">{item.suggestion}</p>
              </article>
            ))
          )}
        </div>
      )}
    </section>
  );
}
