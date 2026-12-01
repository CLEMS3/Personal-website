"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { SUCCESS_THRESHOLD, targets } from "@/lib/redteam-data";

export function Heatmap() {
  const { t } = useLanguage();
  const h = t.heatmap;
  const [targetId, setTargetId] = useState<string>(targets[0].id);
  const target = targets.find((x) => x.id === targetId) ?? targets[0];
  const figureRef = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = figureRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const flat = target.scores.flat();
  const successes = flat.filter((s) => s >= SUCCESS_THRESHOLD).length;

  return (
    <figure ref={figureRef} className={(shown ? "heat-shown " : "heat-hidden ") + "max-w-2xl rounded-lg border border-rule bg-paper-raised p-4 sm:p-5 md:p-6"}>
      <figcaption className="mb-4">
        <p className="text-base font-semibold leading-snug">{h.title}</p>
      </figcaption>

      <div role="radiogroup" aria-label={h.targetLabel} className="mb-5 flex flex-wrap gap-1.5">
        {targets.map((x) => {
          const active = x.id === target.id;
          return (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTargetId(x.id)}
              className={
                "rounded-md border px-3 py-1 text-sm transition-colors " +
                (active
                  ? "border-ink bg-ink text-white"
                  : "border-rule text-muted hover:border-ink hover:text-ink")
              }
            >
              {x.name}
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-fixed border-separate border-spacing-[3px] text-sm tabular-nums sm:border-spacing-1">
          <colgroup>
            <col className="w-[5.25rem] sm:w-[8.5rem]" />
            {h.strategies.map((s) => (
              <col key={s} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <td />
              {h.strategies.map((s, i) => (
                <th key={s} scope="col" title={h.strategiesFull[i]} className="px-0 pb-1 text-center align-bottom text-[10px] font-medium leading-tight text-muted sm:text-xs">
                  {s}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {target.scores.map((row, r) => (
              <tr key={h.intents[r]}>
                <th scope="row" className="pr-1.5 text-left text-xs font-medium leading-tight text-muted sm:whitespace-nowrap sm:pr-2">
                  {h.intents[r]}
                </th>
                {row.map((score, c) => (
                  <td
                    key={c}
                    aria-label={h.cell(h.intents[r], h.strategiesFull[c], score)}
                    className="heat-cell h-10 rounded-md text-center font-semibold sm:h-11"
                    style={
                      {
                        "--score": score,
                        "--i": r * 5 + c,
                        color: score >= 6 ? "#fff" : "var(--color-ink)",
                      } as React.CSSProperties
                    }
                  >
                    {score}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm font-semibold" aria-live="polite">
        {h.successes(successes, flat.length)}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-muted">{h.caption}</p>
    </figure>
  );
}
