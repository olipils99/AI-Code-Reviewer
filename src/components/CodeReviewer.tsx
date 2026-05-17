"use client";

import { useState } from "react";
import { LANGUAGES } from "@/lib/types";

export function CodeReviewer() {
  const [language, setLanguage] = useState("javascript");

  return (
    <div className="p-8">
      <h1 className="mb-4 text-2xl font-semibold">AI Code Reviewer</h1>
      <label className="flex items-center gap-2 text-sm">
        Language
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="rounded border px-2 py-1"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.value} value={lang.value}>
              {lang.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
