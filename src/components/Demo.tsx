"use client";

import { useState } from "react";
import { businesses } from "@/data/demo";

export function Demo() {
  const [businessId, setBusinessId] = useState(businesses[0].id);
  const [turnIndex, setTurnIndex] = useState(0);
  const business = businesses.find((b) => b.id === businessId) ?? businesses[0];
  const turn = business.turns[turnIndex];

  function chooseBusiness(id: string) {
    setBusinessId(id);
    setTurnIndex(0);
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-panel text-ink shadow-2xl shadow-black/30">
      <div className="flex flex-wrap items-center gap-x-1 border-b border-rule px-3 pt-2" role="group" aria-label="Choose a sample business">
        {businesses.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-pressed={b.id === businessId}
            onClick={() => chooseBusiness(b.id)}
            className="min-h-11 cursor-pointer border-b-3 border-transparent px-2.5 text-[15px] font-medium text-soft aria-pressed:border-coral aria-pressed:text-ink sm:px-3"
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="flex min-h-72 flex-col gap-3 p-4 sm:min-h-64 sm:p-5" aria-live="polite">
        <p className="max-w-[85%] self-start rounded-2xl rounded-bl-sm bg-mist px-4 py-2.5">{business.greeting}</p>
        <p key={turn.ask} className="pop max-w-[85%] self-end rounded-2xl rounded-br-sm bg-petrol px-4 py-2.5 text-white">{turn.ask}</p>
        <p key={turn.reply} className="pop pop-late max-w-[85%] self-start rounded-2xl rounded-bl-sm bg-mist px-4 py-2.5">{turn.reply}</p>
      </div>

      <div className="border-t border-rule p-4 sm:px-5">
        <p className="mb-2 text-sm text-soft">Ask it something else</p>
        <div className="flex flex-wrap gap-2">
          {business.turns.map((t, i) => (
            <button
              key={t.ask}
              type="button"
              aria-pressed={i === turnIndex}
              onClick={() => setTurnIndex(i)}
              className="min-h-11 cursor-pointer rounded-full border border-rule px-4 py-1.5 text-left text-[15px] hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-panel"
            >
              {t.ask}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-mist px-4 py-4 sm:min-h-36 sm:px-5">
        <p className="font-semibold">What the assistant did</p>
        <ul className="mt-1.5 space-y-1 text-[15px]">
          {turn.steps.map((s) => (
            <li key={s} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-coral" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
