"use client";

import { reviews } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Quote } from "lucide-react";

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="section-panel relative z-10 -mt-10 bg-navy-deep px-6 pb-28 pt-24 sm:pt-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Client Perspective"
          title="What operators say after close"
          italicWord="after close"
          className="max-w-2xl"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {reviews.map((review, i) => (
            <Reveal key={i} variant="up" delay={(i % 2) * 0.1}>
              <div
                data-cursor-hover
                className="relative flex h-full flex-col justify-between rounded-2xl border border-navy-line/60 bg-navy-card/40 p-9 backdrop-blur-sm transition-colors duration-500 hover:border-chrome/30"
              >
                <Quote className="mb-6 text-chrome/50" size={28} />
                <p className="font-display text-xl italic leading-relaxed text-white sm:text-2xl">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-3 border-t border-navy-line/50 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-line/60 font-mono text-xs text-fog">
                    {review.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{review.name}</p>
                    <p className="font-mono text-[11px] uppercase tracking-wide text-fog-dark">
                      {review.role}
                    </p>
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
