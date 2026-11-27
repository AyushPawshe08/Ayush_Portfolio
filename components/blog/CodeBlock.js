"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

function highlightLine(line, language) {
  if (language === "python") {
    const match = line.match(/^(\s*)(\w+)(\s*=\s*)(\w+\.)(\w+)(\()(".*?")(\))$/);
    if (match) {
      return (
        <>
          <span>{match[1]}</span>
          <span className="text-slate-900 dark:text-slate-100">{match[2]}</span>
          <span className="text-slate-500 dark:text-slate-400">{match[3]}</span>
          <span className="text-sky-700 dark:text-sky-400">{match[4]}</span>
          <span className="text-emerald-700 dark:text-emerald-400">{match[5]}</span>
          <span className="text-slate-500 dark:text-slate-400">{match[6]}</span>
          <span className="text-amber-700 dark:text-amber-300">{match[7]}</span>
          <span className="text-slate-500 dark:text-slate-400">{match[8]}</span>
        </>
      );
    }
    return line;
  }

  // bash / terminal highlighting
  const commentIndex = line.indexOf("#");
  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : "";

  const parts = codePart.trimStart().split(/\s+/);
  const leading = codePart.slice(0, codePart.length - codePart.trimStart().length);
  const cmd = parts[0] || "";
  const rest = codePart.trimStart().slice(cmd.length);

  return (
    <>
      <span>{leading}</span>
      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
        {cmd}
      </span>
      <span className="text-slate-800 dark:text-slate-200">{rest}</span>
      {commentPart && (
        <span className="text-slate-400 dark:text-slate-500">{commentPart}</span>
      )}
    </>
  );
}

export default function CodeBlock({ code, language = "bash" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  const lines = code.trimEnd().split("\n");

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900">
      <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-neutral-800 px-4 py-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code"
          className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11.5px] font-medium text-slate-500 hover:bg-slate-200/60 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-neutral-800 dark:hover:text-slate-200 transition-colors"
        >
          {copied ? (
            <>
              <Check size={12} className="text-emerald-600 dark:text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy size={12} />
              Copy
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13.5px] leading-relaxed text-slate-800 dark:text-slate-200">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="whitespace-pre">
              {highlightLine(line, language)}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
