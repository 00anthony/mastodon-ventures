"use client";

import { services } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section
      id="services"
      className="section-panel relative z-10 -mt-10 bg-navy-deep px-6 pb-28 pt-24 sm:pt-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Do"
          title="Advisory built for restaurant economics"
          italicWord="restaurant"
          className="max-w-2xl"
        />

        <div className="mt-16 divide-y divide-navy-line/50 border-t border-navy-line/50">
          {services.map((service, i) => (
            <Reveal key={service.id} variant="up" delay={i * 0.05}>
              <div
                data-cursor-hover
                className="group grid grid-cols-1 gap-4 py-9 transition-colors sm:grid-cols-[80px_1fr_1fr] sm:gap-8"
              >
                <span className="font-mono text-sm text-chrome">
                  {service.id}
                </span>
                <h3 className="font-display text-2xl font-bold text-white transition-colors group-hover:text-chrome sm:text-3xl">
                  {service.title}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-fog">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
