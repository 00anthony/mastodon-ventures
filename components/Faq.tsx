"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="section-panel relative z-10 -mt-10 bg-navy-deep px-6 pb-28 pt-24 sm:pt-28 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Questions"
          title="Before you reach out"
          italicWord="reach out"
          align="center"
          className="mx-auto items-center text-center"
        />

        <div className="mt-16 divide-y divide-navy-line/50 border-y border-navy-line/50">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} variant="fade" delay={i * 0.04}>
                <div>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    data-cursor-hover
                    className="flex w-full items-center justify-between gap-6 py-7 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg font-bold text-white sm:text-xl">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="shrink-0 text-chrome"
                    >
                      <Plus size={22} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-8 text-sm leading-relaxed text-fog">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
