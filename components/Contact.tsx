"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="section-panel relative z-10 -mt-10 bg-navy px-6 pb-28 pt-24 sm:pt-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Ready to talk through your options?"
          italicWord="your options?"
          className="max-w-2xl"
        />

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1fr]">
          <Reveal variant="up">
            <div className="space-y-10">
              <p className="max-w-sm text-fog leading-relaxed">
                Whether you&rsquo;re exploring a sale, raising growth capital, or
                sourcing acquisitions, the first conversation is confidential
                and costs nothing.
              </p>

              <div className="space-y-6">
                <a
                  href="mailto:advisory@mastodonventures.com"
                  data-cursor-hover
                  className="flex items-center gap-4 text-sm text-fog transition-colors hover:text-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-line/70">
                    <Mail size={16} />
                  </span>
                  advisory@mastodonventures.com
                </a>
                <a
                  href="tel:+18885550142"
                  data-cursor-hover
                  className="flex items-center gap-4 text-sm text-fog transition-colors hover:text-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-line/70">
                    <Phone size={16} />
                  </span>
                  +1 (888) 555-0142
                </a>
                <div className="flex items-center gap-4 text-sm text-fog">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-line/70">
                    <MapPin size={16} />
                  </span>
                  1200 Congress Ave, Austin, TX
                </div>
              </div>

              <div className="flex gap-3 border-t border-navy-line/50 pt-8">
                {["LinkedIn", "X"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    data-cursor-hover
                    className="inline-flex items-center gap-1 rounded-full border border-navy-line/70 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-fog transition-colors hover:border-chrome/50 hover:text-chrome"
                  >
                    {s}
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <div className="rounded-2xl border border-navy-line/60 bg-navy-card/40 p-8 backdrop-blur-sm sm:p-10">
              {submitted ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <p className="font-display text-2xl font-bold text-white">
                    Message received.
                  </p>
                  <p className="mt-3 max-w-xs text-sm text-fog">
                    A member of our advisory team will respond within one
                    business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        className="w-full border-b border-navy-line/70 bg-transparent py-2.5 text-white outline-none transition-colors focus:border-chrome"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                        Company
                      </label>
                      <input
                        type="text"
                        className="w-full border-b border-navy-line/70 bg-transparent py-2.5 text-white outline-none transition-colors focus:border-chrome"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      className="w-full border-b border-navy-line/70 bg-transparent py-2.5 text-white outline-none transition-colors focus:border-chrome"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                      Approximate Enterprise Value
                    </label>
                    <select
                      required
                      defaultValue=""
                      className="w-full border-b border-navy-line/70 bg-transparent py-2.5 text-white outline-none transition-colors focus:border-chrome [&>option]:bg-navy-deep"
                    >
                      <option value="" disabled>
                        Select a range
                      </option>
                      <option>$20M – $75M</option>
                      <option>$75M – $150M</option>
                      <option>$150M – $250M</option>
                      <option>$250M – $400M</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                      Tell us about your business
                    </label>
                    <textarea
                      rows={3}
                      className="w-full resize-none border-b border-navy-line/70 bg-transparent py-2.5 text-white outline-none transition-colors focus:border-chrome"
                    />
                  </div>
                  <button
                    type="submit"
                    data-cursor-hover
                    className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-chrome-gradient bg-[length:200%_auto] bg-left px-8 py-4 font-mono text-[11px] uppercase tracking-widest text-navy-deep transition-[background-position,transform] duration-700 hover:scale-[1.01] hover:bg-right sm:w-auto"
                  >
                    Send Message
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
