"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { timelinePeriods } from "@/content/timeline";

export default function Timeline() {
  const [activeId, setActiveId] = useState(timelinePeriods[0].id);
  const active = timelinePeriods.find((p) => p.id === activeId) ?? timelinePeriods[0];

  return (
    <section className="container-tix py-16">
      <SectionHeading
        eyebrow="History"
        title="Over 20 Years"
        description="To provide a local facility for the exchange of internet traffic. This is usually best done by an independent body like an industry association. We did and do encourage ISPs in Tanzania to connect their networks with each other and transfer traffic more directly."
      />

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-[260px_1fr] items-start">
        {/* Left Column: Years Navigation Box */}
        <div className="rounded-2xl border border-surface-border bg-white p-4 shadow-sm flex flex-col gap-3">
          <div className="px-3 pt-2 pb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-navy-900">
              Select Years
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {timelinePeriods.map((period) => (
              <button
                key={period.id}
                onClick={() => setActiveId(period.id)}
                className={`w-full rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition-all duration-200 ${
                  period.id === activeId
                    ? "bg-brand-blue text-white shadow-md shadow-brand-blue/20"
                    : "border border-surface-border text-ink-600 hover:border-brand-blue/50 hover:bg-surface-muted/50"
                }`}
              >
                {period.years}
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Events Display Container */}
        <div className="rounded-2xl border border-surface-border bg-white p-6 md:p-8 shadow-sm">
          <div className="mb-6 pb-4 border-b border-surface-border flex items-center justify-between">
            <h3 className="text-lg font-bold text-navy-900">
              Milestones ({active.years})
            </h3>
          </div>
          <ul className="space-y-6">
            {active.events.map((event, i) => (
              <li key={i} className="flex items-start gap-4 text-sm leading-relaxed text-ink-600">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                  <span className="h-2 w-2 rounded-full bg-brand-blue" />
                </span>
                <span className="pt-0.5">{event}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}