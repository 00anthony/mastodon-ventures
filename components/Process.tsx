"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { processSteps } from "@/lib/data";
import Reveal from "./Reveal";

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const distance = track.scrollWidth - section.clientWidth;

      const ctx = gsap.context(() => {
        gsap.to(track, {
          x: -distance,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance + section.clientWidth * 0.4}`,
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="process"
      className="section-panel relative z-10 -mt-10 overflow-hidden bg-navy px-6 pb-24 pt-24 sm:pt-28 lg:px-0"
    >
      <div ref={sectionRef} className="lg:h-screen lg:overflow-hidden">
        <div className="mx-auto max-w-7xl px-0 lg:px-10">
          <div className="px-6 lg:px-0">
            <Reveal variant="fade" duration={0.6}>
              <span className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest2 text-chrome">
                <span className="h-px w-8 bg-chrome/60" />
                The Ledger
              </span>
            </Reveal>
            <Reveal variant="up" delay={0.08}>
              <h2 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Five stages,{" "}
                <em className="bg-chrome-gradient bg-[length:200%_auto] bg-clip-text font-normal italic text-transparent animate-shimmer">
                  one
                </em>{" "}
                timeline
              </h2>
            </Reveal>
            <Reveal variant="up" delay={0.16}>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-fog lg:hidden">
                Every engagement moves through the same disciplined sequence —
                scroll to walk through it.
              </p>
            </Reveal>
          </div>

          <div
            ref={trackRef}
            className="mt-14 flex flex-col gap-5 px-6 lg:mt-20 lg:w-max lg:flex-row lg:gap-8 lg:px-10"
          >
            {processSteps.map((step) => (
              <div
                key={step.id}
                data-cursor-hover
                className="group relative flex w-full shrink-0 flex-col justify-between rounded-2xl border border-navy-line/60 bg-navy-card/50 p-8 backdrop-blur-sm transition-colors duration-500 hover:border-chrome/40 lg:h-[420px] lg:w-[380px]"
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl font-bold text-navy-line transition-colors duration-500 group-hover:text-chrome/40">
                    {step.id}
                  </span>
                  <span className="rounded-full border border-navy-line/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                    {step.duration}
                  </span>
                </div>
                <div className="mt-10">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-fog">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="hidden shrink-0 items-center pl-4 pr-10 lg:flex">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-fog-dark">
                <span className="h-px w-10 bg-navy-line" />
                Engagement Complete
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
