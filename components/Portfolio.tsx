"use client";

import { deals } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ArrowUpRight } from "lucide-react";

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="section-panel relative z-10 -mt-10 bg-navy px-6 pb-28 pt-24 sm:pt-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Transactions"
            title="A record built one closing"
            italicWord="closing"
            className="max-w-xl"
          />
          <Reveal variant="fade" delay={0.15}>
            <p className="max-w-sm text-sm leading-relaxed text-fog">
              Representative engagements across full-service, fast-casual, and
              multi-brand restaurant platforms. Names available upon request
              under NDA.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {deals.map((deal, i) => (
            <Reveal key={deal.id} variant="up" delay={(i % 3) * 0.08}>
              <div
                data-cursor-hover
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-navy-line/60 bg-navy-card/60 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-chrome/40 hover:bg-navy-card"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-chrome/0 blur-2xl transition-all duration-500 group-hover:bg-chrome/10" />

                <div className="relative flex items-start justify-between">
                  <span className="font-mono text-[11px] text-fog-dark">
                    TXN.{deal.id}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-fog-dark transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-chrome"
                  />
                </div>

                <div className="relative mt-10">
                  <h3 className="font-display text-xl font-bold leading-snug text-white">
                    {deal.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-fog">{deal.sector}</p>
                </div>

                <div className="relative mt-8 flex items-end justify-between border-t border-navy-line/60 pt-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                      Enterprise Value
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-chrome">
                      {deal.ev}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                      {deal.type}
                    </p>
                    <p className="mt-1 text-sm text-fog">{deal.units}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
