"use client";

import { useState } from "react";
import { CodeEditor } from "./CodeEditor";
import { LANGUAGES } from "@/lib/types";

const SAMPLE_CODE = `function fetchUser(id) {
  const query = "SELECT * FROM users WHERE id = " + id;
  return db.query(query);
}`;

export function CodeReviewer() {
  const [code, setCode] = useState(SAMPLE_CODE);
  const [language, setLanguage] = useState("javascript");

  return (
    <div className="flex h-screen flex-col p-4">
      <h1 className="mb-4 text-2xl font-semibold">AI Code Reviewer</h1>
      <div className="mb-3 flex items-center gap-2">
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
      <CodeEditor
        value={code}
        onChange={setCode}
        language={language}
        placeholder="// Paste your code here…"
      />
    </div>
  );
}
