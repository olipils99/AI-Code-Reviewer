"use client";

import { useCallback, useEffect, useRef } from "react";
import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import python from "highlight.js/lib/languages/python";
import csharp from "highlight.js/lib/languages/csharp";
import java from "highlight.js/lib/languages/java";
import go from "highlight.js/lib/languages/go";
import rust from "highlight.js/lib/languages/rust";
import php from "highlight.js/lib/languages/php";
import ruby from "highlight.js/lib/languages/ruby";
import sql from "highlight.js/lib/languages/sql";
import xml from "highlight.js/lib/languages/xml";
import css from "highlight.js/lib/languages/css";

hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("python", python);
hljs.registerLanguage("csharp", csharp);
hljs.registerLanguage("java", java);
hljs.registerLanguage("go", go);
hljs.registerLanguage("rust", rust);
hljs.registerLanguage("php", php);
hljs.registerLanguage("ruby", ruby);
hljs.registerLanguage("sql", sql);
hljs.registerLanguage("xml", xml);
hljs.registerLanguage("css", css);

const HL_LANG: Record<string, string> = {
  javascript: "javascript",
  typescript: "typescript",
  python: "python",
  csharp: "csharp",
  java: "java",
  go: "go",
  rust: "rust",
  php: "php",
  ruby: "ruby",
  sql: "sql",
  html: "xml",
  css: "css",
};

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  placeholder?: string;
}

export function CodeEditor({
  value,
  onChange,
  language,
  placeholder,
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const hlLang = HL_LANG[language] ?? "javascript";

  const syncHighlight = useCallback(() => {
    const pre = preRef.current;
    if (!pre) return;
    const codeEl = pre.querySelector("code");
    if (!codeEl) return;

    if (value) {
      codeEl.textContent = value.endsWith("\n") ? value + " " : value;
      hljs.highlightElement(codeEl as HTMLElement);
    } else {
      codeEl.textContent = placeholder ?? "";
      codeEl.className = `language-${hlLang} hljs`;
      codeEl.removeAttribute("data-highlighted");
    }
  }, [value, hlLang, placeholder]);

  useEffect(() => {
    syncHighlight();
  }, [syncHighlight]);

  const handleScroll = () => {
    const ta = textareaRef.current;
    const pre = preRef.current;
    if (ta && pre) {
      pre.scrollTop = ta.scrollTop;
      pre.scrollLeft = ta.scrollLeft;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.currentTarget;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const next = value.substring(0, start) + "  " + value.substring(end);
      onChange(next);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
    }
  };

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg border border-slate-700/80 bg-[#0d1117]">
      <pre
        ref={preRef}
        aria-hidden
        className="editor-highlight pointer-events-none absolute inset-0 m-0 overflow-auto p-4 font-mono text-sm leading-relaxed"
      >
        <code className={`language-${hlLang} hljs`} />
      </pre>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        placeholder={placeholder}
        className="editor-input absolute inset-0 m-0 resize-none overflow-auto bg-transparent p-4 font-mono text-sm leading-relaxed text-transparent caret-sky-400 outline-none"
      />
    </div>
  );
}
