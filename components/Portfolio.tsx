"use client";

import { deals } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import DealCard from "./DealCard";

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
              <DealCard deal={deal} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
