"use client";

import { useState } from "react";
import { CodeEditor } from "./CodeEditor";
import { ReviewResults } from "./ReviewResults";
import { LANGUAGES, type CodeReviewResult } from "@/lib/types";

const SAMPLE_CODE = `function fetchUser(id) {
  const query = "SELECT * FROM users WHERE id = " + id;
  return db.query(query);
}

async function getUser(req, res) {
  const user = await fetchUser(req.params.id);
  res.send(user);
}`;

export function CodeReviewer() {
  const [code, setCode] = useState(SAMPLE_CODE);
  const [language, setLanguage] = useState("javascript");
  const [result, setResult] = useState<CodeReviewResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) {
      setError("Please paste some code to review.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Review request failed.");
      }

      setResult(data as CodeReviewResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid h-screen grid-cols-2 gap-4 p-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h1 className="text-xl font-semibold">AI Code Reviewer</h1>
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
        <CodeEditor
          value={code}
          onChange={setCode}
          language={language}
          placeholder="// Paste your code here…"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {loading ? "Reviewing…" : "Review Code"}
        </button>
      </form>
      <div className="flex flex-col gap-2">
        <h2 className="font-semibold">Analysis results</h2>
        <ReviewResults result={result} loading={loading} error={error} />
      </div>
    </div>
  );
}
