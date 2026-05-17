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
    <div className="flex h-screen flex-col bg-slate-950 text-slate-100">
      <header className="shrink-0 border-b border-slate-800/80 bg-slate-900/50 px-6 py-4">
        <h1 className="text-xl font-semibold tracking-tight text-slate-100">
          AI Code Reviewer
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Powered by Claude · Bug, security, performance &amp; style analysis
        </p>
      </header>

      <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
        <section className="flex min-h-0 flex-col border-b border-slate-800/80 p-4 lg:border-b-0 lg:border-r">
          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-sm text-slate-400">
                Language
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-slate-200 outline-none focus:border-sky-500/60 focus:ring-1 focus:ring-sky-500/40"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                disabled={loading}
                className="ml-auto rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Reviewing…" : "Review Code"}
              </button>
            </div>

            <CodeEditor
              value={code}
              onChange={setCode}
              language={language}
              placeholder="// Paste your code here…"
            />
          </form>
        </section>

        <section className="flex min-h-0 flex-col p-4">
          <h2 className="mb-3 shrink-0 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Analysis results
          </h2>
          <div className="min-h-0 flex-1 overflow-hidden">
            <ReviewResults result={result} loading={loading} error={error} />
          </div>
        </section>
      </main>
    </div>
  );
}
