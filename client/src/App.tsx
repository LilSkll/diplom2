import { useEffect, useState, type ReactNode } from "react";
import { Brain, GitCompareArrows, Languages, Sparkles } from "lucide-react";
import { ComparisonPanel } from "./components/ComparisonPanel";
import { InputPanel } from "./components/InputPanel";
import { OutputTabs } from "./components/OutputTabs";
import { ThemeToggle } from "./components/ThemeToggle";
import { analyzeText } from "./lib/api";
import type { AnalysisResult, Language } from "./types";

const THEME_KEY = "neurolingo_theme";

function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem(THEME_KEY) === "dark",
  );
  const [text, setText] = useState(
    "Although I have studied Spanish for years, I still make mistakes when speaking quickly.",
  );
  const [sourceLanguage, setSourceLanguage] = useState<Language>("English");
  const [targetLanguage, setTargetLanguage] = useState<Language>("Spanish");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, darkMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  async function handleAnalyze() {
    if (!text.trim()) {
      setError("Please enter text for analysis.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const response = await analyzeText({
        text,
        sourceLanguage,
        targetLanguage,
      });
      setResult(response);
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : "Unexpected request error.",
      );
    } finally {
      setLoading(false);
    }
  }

  function copyResult() {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
  }

  function exportResult() {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "analysis-result.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(circle_at_10%_0%,_#c7d2fe_0%,_transparent_32%),radial-gradient(circle_at_90%_8%,_#99f6e4_0%,_transparent_22%),radial-gradient(circle_at_30%_85%,_#e0e7ff_0%,_transparent_26%)] dark:bg-[radial-gradient(circle_at_10%_0%,_#1d4ed8_0%,_transparent_28%),radial-gradient(circle_at_90%_8%,_#0f766e_0%,_transparent_20%),radial-gradient(circle_at_30%_85%,_#1e1b4b_0%,_transparent_22%)]" />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6">
        <header className="overflow-hidden rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-xl shadow-slate-300/40 backdrop-blur-sm dark:border-slate-700/70 dark:bg-slate-900/75 dark:shadow-slate-950/60">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-cyan-300">
                Linguistic Intelligence Platform
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">
                Neural Linguistics Studio
              </h1>
              <p className="mt-4 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                Production-grade analyzer for translation quality, grammar diagnostics, and
                constituency syntax trees with language-to-language structural insights.
              </p>
            </div>
            <ThemeToggle darkMode={darkMode} onToggle={() => setDarkMode((x) => !x)} />
          </div>
          <div className="mt-6 grid gap-3 text-sm md:grid-cols-4">
            <FeatureBadge icon={<Sparkles size={16} />} title="AI Insights" note="Cross-language interpretation" />
            <FeatureBadge icon={<Brain size={16} />} title="Grammar Intelligence" note="POS + key rule extraction" />
            <FeatureBadge icon={<Languages size={16} />} title="4 Languages" note="EN / ES / DE / RU comparison" />
            <FeatureBadge icon={<GitCompareArrows size={16} />} title="Deploy-ready" note="Vercel API-first architecture" />
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
          <InputPanel
            text={text}
            sourceLanguage={sourceLanguage}
            targetLanguage={targetLanguage}
            onTextChange={setText}
            onSourceChange={setSourceLanguage}
            onTargetChange={setTargetLanguage}
            onAnalyze={handleAnalyze}
            loading={loading}
          />

          <div className="space-y-4">
            {error ? (
              <p className="rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                {error}
              </p>
            ) : null}

            <OutputTabs result={result} />
            <ComparisonPanel result={result} />

            <div className="flex flex-wrap gap-2">
              <button
                onClick={copyResult}
                disabled={!result}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
                type="button"
              >
                Copy results
              </button>
              <button
                onClick={exportResult}
                disabled={!result}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
                type="button"
              >
                Export JSON
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureBadge({
  icon,
  title,
  note,
}: {
  icon: ReactNode;
  title: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white/75 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/85">
      <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
        {icon}
        <p className="text-sm font-semibold">{title}</p>
      </div>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{note}</p>
    </div>
  );
}

export default App;
