import type { AnalysisResult, Language } from "../types";

const LANGUAGE_ORDER: Language[] = ["English", "Spanish", "German", "Russian"];

type Props = {
  result: AnalysisResult | null;
};

export function ComparisonPanel({ result }: Props) {
  if (!result) {
    return null;
  }

  return (
    <section className="rounded-[26px] border border-white/70 bg-white/90 p-5 shadow-lg shadow-slate-300/30 backdrop-blur-sm dark:border-slate-700/70 dark:bg-slate-900/75 dark:shadow-slate-950/50">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        Translation Comparison Panel
      </h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {LANGUAGE_ORDER.map((lang) => (
          <article
            key={lang}
            className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-300">
                {lang}
              </h3>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                {lang.slice(0, 2).toUpperCase()}
              </span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
              {result.translationsByLanguage[lang]}
            </p>
          </article>
        ))}
      </div>

      <h3 className="mt-5 text-sm font-semibold text-slate-700 dark:text-slate-200">
        Structural differences
      </h3>
      <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-200">
        {result.structureDifferences.map((item) => (
          <li key={item} className="rounded-xl bg-slate-50 p-2 dark:bg-slate-800">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
