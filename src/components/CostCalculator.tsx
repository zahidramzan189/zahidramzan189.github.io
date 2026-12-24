"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/links";

const WEEKS_PER_YEAR = 48;
const currencies = ["USD", "GBP", "EUR", "AED", "PKR"] as const;

export function CostCalculator() {
  const [hours, setHours] = useState(10);
  const [rate, setRate] = useState(15);
  const [currency, setCurrency] = useState<string>("USD");

  const yearlyHours = hours * WEEKS_PER_YEAR;
  const yearlyCost = new Intl.NumberFormat("en", { style: "currency", currency, maximumFractionDigits: 0 }).format(yearlyHours * rate);
  const message = `Hi Zahid, we spend about ${hours} hours a week on a repetitive task (around ${yearlyCost} a year). The task is: `;

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div>
        <h2 className="heading">What does one repeated task cost you?</h2>
        <p className="mt-4 max-w-[52ch]">Pick a job your team does by hand every week. If the yearly figure is small, leave it alone. If it surprises you, it&apos;s a good first thing to automate.</p>
        <div className="mt-8 space-y-6">
          <div>
            <label htmlFor="hours" className="flex justify-between font-medium">
              Hours spent each week <output className="tabular-nums">{hours}</output>
            </label>
            <input id="hours" type="range" min={1} max={60} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="mt-1 h-11 w-full cursor-pointer accent-petrol dark-accent" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="rate" className="font-medium">Cost of one hour</label>
              <input id="rate" type="number" inputMode="numeric" min={0} max={100000} value={rate} onChange={(e) => setRate(Math.min(100000, Math.max(0, Number(e.target.value))))} className="field mt-1.5" />
            </div>
            <div>
              <label htmlFor="currency" className="font-medium">Currency</label>
              <select id="currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className="field mt-1.5">
                {currencies.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-3xl bg-coral p-7 text-[#1c0d08] sm:p-10">
        <p className="text-lg">You spend about</p>
        <p className="my-1 text-[clamp(2.5rem,6vw,4.5rem)] leading-none font-bold tracking-tight">{yearlyCost}</p>
        <p className="text-lg">a year on it, or {yearlyHours.toLocaleString("en")} working hours.</p>
        <p className="mt-5 text-[15px]">Based on {WEEKS_PER_YEAR} working weeks. Automation rarely removes all of it, so ask what part is realistic.</p>
        <a href={whatsappLink(message)} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[#1c0d08] px-6 font-semibold text-white">WhatsApp me this task</a>
      </div>
    </div>
  );
}
