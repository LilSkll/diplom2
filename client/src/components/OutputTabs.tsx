import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { AnalysisResult, SyntaxTreeNode } from "../types";
import { SyntaxTreeView } from "./SyntaxTreeView";

type TabId = "translation" | "grammar" | "syntax";

type Props = {
  result: AnalysisResult | null;
};

export function OutputTabs({ result }: Props) {
  const [tab, setTab] = useState<TabId>("translation");

  if (!result) {
    return (
      <section className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-400">
        Press Analyze to generate translation, grammar notes, and a syntax tree.
      </section>
    );
  }

  return (
    <section className="rounded-[26px] border border-white/70 bg-white/90 p-5 shadow-lg shadow-slate-300/30 backdrop-blur-sm dark:border-slate-700/70 dark:bg-slate-900/75 dark:shadow-slate-950/50">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Analysis Console</h2>
      <div className="mt-4 flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/80">
        {(["translation", "grammar", "syntax"] as const).map((id) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              tab === id
                ? "bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white"
                : "text-slate-600 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-slate-700/70"
            }`}
          >
            {id === "translation"
              ? "Translation"
              : id === "grammar"
                ? "Grammar + POS"
                : "Syntax Tree"}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="mt-4"
        >
          {tab === "translation" ? (
            <div className="space-y-5">
              <section className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-300">
                  Translation Block
                </h3>
                <p className="text-slate-800 dark:text-slate-100">{result.translation}</p>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-300">
                  AI Insights
                </h3>
                <ul className="space-y-2">
                  {result.structureDifferences.slice(0, 3).map((point, index) => (
                    <li
                      key={point}
                      className="rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:bg-slate-900/60 dark:text-slate-100"
                    >
                      <span className="mr-2 font-semibold text-blue-600 dark:text-cyan-300">
                        Insight {String(index + 1).padStart(2, "0")}
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : null}

          {tab === "grammar" ? (
            <div className="space-y-4">
              <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-300">
                  Grammar Analysis
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  {result.grammarAnalysis.summary}
                </p>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-300">
                  Syntax Comparison
                </h3>
                <div className="grid gap-2 md:grid-cols-2">
                  {buildSyntaxSegments(result.syntaxTree).map((segment, index) => (
                    <article
                      key={`${segment.label}-${segment.content}-${index}`}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900/50"
                    >
                      <p className="text-xs font-semibold text-blue-600 dark:text-cyan-300">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {segment.label}
                      </p>
                      <p className="mt-1 text-sm text-slate-800 dark:text-slate-100">
                        {segment.content}
                      </p>
                    </article>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-300">
                  Parts of Speech
                </h3>
                <ul className="grid gap-2 md:grid-cols-2">
                  {result.grammarAnalysis.partsOfSpeech.map((part) => (
                    <li
                      key={`${part.token}-${part.pos}`}
                      className="rounded-2xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
                    >
                      <strong>{part.token}</strong> ({part.pos}) - {part.explanation}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : null}

          {tab === "syntax" ? <SyntaxTreeView tree={result.syntaxTree} /> : null}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function buildSyntaxSegments(tree: SyntaxTreeNode): Array<{ label: string; content: string }> {
  const children = tree.children ?? [];
  if (children.length === 0) {
    return [{ label: "Clause", content: tree.name }];
  }

  return children.slice(0, 4).map((child, index) => ({
    label: inferLabel(child.name, index),
    content: collectLeaves(child).slice(0, 8).join(" ") || child.name,
  }));
}

function inferLabel(nodeName: string, index: number): string {
  const upper = nodeName.toUpperCase();
  if (upper.includes("NP")) return index === 0 ? "Subject" : "Noun phrase";
  if (upper.includes("VP")) return "Verb complex";
  if (upper.includes("PP")) return "Prepositional phrase";
  return `Segment ${index + 1}`;
}

function collectLeaves(node: SyntaxTreeNode): string[] {
  const children = node.children ?? [];
  if (children.length === 0) return [node.name];
  return children.flatMap((child) => collectLeaves(child));
}
