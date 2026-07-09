"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import SplineScene from "./SplineScene";
import Reveal from "./Reveal";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy-deep pt-28"
    >
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <Image
          src='/dark-skyline.avif'
          alt="Background"
          fill
          quality={75} // adjust for file size
          priority // optional: keeps LCP fast if this is above the fold
          className='object-cover object-center transition-opacity duration-1000 opacity-10'
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 70% 20%, rgba(183,194,202,0.08), transparent), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(148,163,172,0.06), transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,172,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,172,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-4 lg:px-10">
        <div>
          <Reveal variant="fade" duration={0.6}>
            <span className="mb-7 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest2 text-chrome">
              <span className="h-px w-8 bg-chrome/60" />
              Strategic Advisory &middot; Restaurant M&amp;A
            </span>
          </Reveal>

          <h1 className="font-display text-[2.75rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              Capital discipline
            </motion.span>
            <motion.span
              className="block bg-chrome-gradient bg-[length:25%_auto] bg-clip-text italic text-transparent "
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            >
              for the kitchen
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            >
              you built.
            </motion.span>
          </h1>

          <Reveal variant="up" delay={0.55}>
            <p className="mt-8 max-w-lg text-balance text-lg leading-relaxed text-fog">
              Mastodon Ventures advises multi-unit restaurant operators through
              acquisitions, recapitalizations, and exits between{" "}
              <span className="text-white">$20M and $400M</span> in enterprise
              value. Sector depth, institutional process.
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.7}>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                data-cursor-hover
                className="group inline-flex items-center gap-2 rounded-full bg-chrome-gradient bg-[length:200%_auto] bg-left px-8 py-4 font-mono text-[11px] uppercase tracking-widest text-navy-deep transition-[background-position,transform] duration-700 hover:scale-[1.03] hover:bg-right"
              >
                Start a Conversation
                <ArrowDownRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <a
                href="#portfolio"
                data-cursor-hover
                className="font-mono text-[11px] uppercase tracking-widest text-fog underline decoration-navy-line underline-offset-8 transition-colors hover:text-white"
              >
                View Track Record
              </a>
            </div>
          </Reveal>

          <Reveal variant="fade" delay={0.9}>
            <div className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-navy-line/60 pt-8">
              <div>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">$2.1B+</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                  Transaction Value
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">60+</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                  Deals Closed
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">18wk</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                  Avg. Time to Close
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <motion.div
          className="relative hidden h-172 lg:block overflow-visible z-100 -mx-14 "
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          <SplineScene />
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="font-mono text-[10px] uppercase tracking-widest text-fog-dark">
          Scroll
        </span>
        <motion.div
          className="h-10 w-px bg-navy-line"
          animate={{ scaleY: [0, 1, 0] }}
          style={{ transformOrigin: "top" }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
}
