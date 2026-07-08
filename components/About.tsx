"use client";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const partners = [
  {
    name: "Nathaniel Cross",
    role: "Managing Partner",
    bio: "Eighteen years advising multi-unit operators, formerly head of restaurant coverage at a bulge-bracket bank.",
  },
  {
    name: "Elena Marsh",
    role: "Head of Buy-Side",
    bio: "Sources and underwrites acquisition targets for platform sponsors across full-service and QSR formats.",
  },
  {
    name: "David Okonkwo",
    role: "Director, Valuation",
    bio: "Builds the operating models and comps analysis behind every engagement, from LOI through close.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="section-panel relative z-10 -mt-10 bg-navy px-6 pb-28 pt-24 sm:pt-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Mastodon Ventures"
          title="Built by operators, for operators"
          italicWord="operators, for operators"
          className="max-w-2xl"
        />

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal variant="up">
            <div className="space-y-6 text-lg leading-relaxed text-fog">
              <p>
                Mastodon Ventures was founded on a simple observation: restaurant
                groups scaling past $20 million in enterprise value were being
                advised by generalists who understood M&amp;A mechanics but not
                same-store sales, labor structure, or franchise economics.
              </p>
              <p className="text-white">
                We built a firm that speaks both languages fluently — capital
                markets and kitchen operations — and it shows in how our deals
                get structured, negotiated, and closed.
              </p>
              <p>
                Every engagement is led by a partner who has either operated,
                financed, or acquired restaurant concepts directly. That
                proximity to the business is the entire reason clients come
                back to us for their second and third transactions.
              </p>
            </div>
          </Reveal>

          <Reveal variant="scale" delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-navy-line/60 bg-navy-card/50 p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 20%, rgba(183,194,202,0.12), transparent 55%)",
                }}
              />
              <div className="relative grid grid-cols-2 gap-8">
                <div>
                  <p className="font-display text-3xl font-bold text-white">2011</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                    Founded
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">14</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                    Advisory Team
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">31</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                    States Covered
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">92%</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-fog-dark">
                    Repeat / Referral
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {partners.map((partner, i) => (
            <Reveal key={partner.name} variant="up" delay={i * 0.08}>
              <div
                data-cursor-hover
                className="rounded-2xl border border-navy-line/60 bg-navy-card/40 p-7 transition-colors duration-500 hover:border-chrome/30"
              >
                <h3 className="font-display text-lg font-bold text-white">
                  {partner.name}
                </h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-chrome">
                  {partner.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-fog">
                  {partner.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
