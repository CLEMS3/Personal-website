"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { visitedCountries } from "@/lib/hobbies-data";
import type { MapView } from "@/lib/world-map";

type Tip = { id: string; x: number; y: number };

const visitedById = new Map(visitedCountries.map((c) => [c.id, c]));

type ViewId = "world" | "europe";

export function TravelMap({ views }: { views: Record<ViewId, MapView> }) {
  const { t, language } = useLanguage();
  const tr = t.hobbies.travel;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);
  const [viewId, setViewId] = useState<ViewId>("world");
  const { shapes, dots, width, height } = views[viewId];
  const viewOptions: { id: ViewId; name: string }[] = [
    { id: "world", name: tr.viewWorld },
    { id: "europe", name: tr.viewEurope },
  ];

  const name = (id: string) => {
    const c = visitedById.get(id);
    return c ? c[language] : "";
  };

  /** Places the tooltip from a pointer event, in pixels relative to the map box. */
  const fromPointer = (id: string, e: React.PointerEvent) => {
    const box = wrapRef.current?.getBoundingClientRect();
    if (!box) return;
    setTip({ id, x: e.clientX - box.left, y: e.clientY - box.top });
  };

  /** Keyboard focus has no pointer, so anchor the tooltip on the shape's centre. */
  const fromFocus = (id: string, el: SVGGraphicsElement) => {
    const box = wrapRef.current?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (!box) return;
    setTip({ id, x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top });
  };

  const interactive = (id: string) => ({
    tabIndex: 0,
    role: "img" as const,
    "aria-label": name(id) + (visitedById.get(id)?.lived ? ` (${tr.lived})` : ""),
    onPointerMove: (e: React.PointerEvent) => fromPointer(id, e),
    onPointerDown: (e: React.PointerEvent) => fromPointer(id, e),
    onPointerLeave: () => setTip(null),
    onFocus: (e: React.FocusEvent<SVGGraphicsElement>) => fromFocus(id, e.currentTarget),
    onBlur: () => setTip(null),
  });

  /** Lived-in countries get their own colour; the hovered or focused country dims slightly. */
  const fillClass = (id: string) =>
    (visitedById.get(id)?.lived ? "fill-lived" : "fill-accent") + (tip?.id === id ? " opacity-70" : "");

  const list = visitedCountries.map((c) => c[language]).join(", ");
  const tipCountry = tip ? visitedById.get(tip.id) : undefined;
  const flipLeft = tip ? tip.x > (wrapRef.current?.clientWidth ?? 0) * 0.7 : false;

  return (
    <figure>
      <div className="mb-3 flex justify-end">
        <div role="radiogroup" aria-label={tr.viewLabel} className="flex gap-1.5">
          {viewOptions.map((v) => {
            const active = v.id === viewId;
            return (
              <button
                key={v.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setTip(null);
                  setViewId(v.id);
                }}
                className={
                  "rounded-md border px-3 py-1 text-sm transition-colors " +
                  (active ? "border-ink bg-ink text-white" : "border-rule text-muted hover:border-ink hover:text-ink")
                }
              >
                {v.name}
              </button>
            );
          })}
        </div>
      </div>
      <div ref={wrapRef} className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full"
          role="group"
          aria-label={tr.mapLabel(list)}
        >
          <g>
            {shapes
              .filter((s) => !visitedById.has(s.id))
              .map((s) => (
                <path key={viewId + s.id} d={s.d} className="fill-rule stroke-paper" strokeWidth={0.6} aria-hidden />
              ))}
          </g>
          <g>
            {shapes
              .filter((s) => visitedById.has(s.id))
              .map((s) => (
                <path
                  key={viewId + s.id}
                  d={s.d}
                  strokeWidth={0.6}
                  className={
                    "cursor-default stroke-paper outline-none transition-colors " +
                    fillClass(s.id)
                  }
                  {...interactive(s.id)}
                />
              ))}
          </g>
          <g>
            {dots.map((d) => (
              <g key={viewId + d.id} {...interactive(d.id)} className="outline-none">
                {/* Generous invisible hit area around a small dot. */}
                <circle cx={d.x} cy={d.y} r={9} fill="transparent" />
                <circle
                  cx={d.x}
                  cy={d.y}
                  r={4}
                  strokeWidth={2}
                  className={"stroke-paper transition-colors " + fillClass(d.id)}
                />
              </g>
            ))}
          </g>
        </svg>

        {tip && tipCountry && (
          <div
            role="status"
            className="pointer-events-none absolute z-10 whitespace-nowrap rounded-md border border-rule bg-paper-raised px-3 py-1.5 text-sm shadow-sm"
            style={{
              left: tip.x,
              top: tip.y,
              transform: `translate(${flipLeft ? "calc(-100% - 12px)" : "12px"}, calc(-100% - 8px))`,
            }}
          >
            <span className="font-semibold">{tipCountry[language]}</span>
          </div>
        )}
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="h-3 w-3 rounded-[3px] bg-accent" />
          {tr.legendVisited}
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="h-3 w-3 rounded-[3px] bg-lived" />
          {tr.legendLived}
        </span>
      </figcaption>
    </figure>
  );
}
