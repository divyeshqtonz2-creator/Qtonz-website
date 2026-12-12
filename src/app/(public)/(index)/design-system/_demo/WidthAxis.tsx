"use client";

import { useId, useState } from "react";

/** Live control of Archivo's width axis — the basis of the kinetic typography. */
export function WidthAxis() {
  const id = useId();
  const [w, setW] = useState(100);
  return (
    <div className="flex flex-col gap-6">
      <p
        className="font-display-normal text-display-lg leading-none font-semibold uppercase"
        style={{ fontVariationSettings: `"wdth" ${w}` }}
      >
        Qtonz
      </p>
      <label htmlFor={id} className="flex items-center gap-4 text-label-mono text-muted">
        wdth <span className="w-10 text-fg tabular-nums">{w}</span>
        <input
          id={id}
          type="range"
          min={62}
          max={125}
          value={w}
          onChange={(e) => setW(Number(e.target.value))}
          className="w-full max-w-sm accent-[var(--color-volt)]"
        />
      </label>
    </div>
  );
}
