"use client";

import { useState } from "react";
import { ClipboardList, X } from "lucide-react";

/**
 * Development-only panel listing what still needs real content.
 * Rendered only when NODE_ENV !== "production" (see layout.tsx).
 */
export function DevChecklist({ items }: { items: { label: string; where: string }[] }) {
  const [open, setOpen] = useState(false);
  if (items.length === 0) return null;
  return (
    <div className="fixed bottom-4 right-4 z-[60] max-w-[calc(100vw-2rem)] font-mono text-xs">
      {open ? (
        <div className="glass w-80 max-w-full rounded-2xl border border-amber-400/40 p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold text-amber-500">Setup checklist · dev only</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close checklist" className="text-muted hover:text-fg">
              <X className="size-4" />
            </button>
          </div>
          <ul className="max-h-72 space-y-2 overflow-auto pr-1">
            {items.map((i) => (
              <li key={i.label} className="rounded-lg border border-line p-2">
                <p className="text-fg">{i.label}</p>
                <p className="mt-0.5 text-subtle">{i.where}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-subtle">Placeholders are hidden in production builds.</p>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="glass flex items-center gap-2 rounded-full border border-amber-400/40 px-3 py-2 text-amber-500 shadow-xl">
          <ClipboardList className="size-4" /> {items.length} to fill in
        </button>
      )}
    </div>
  );
}
