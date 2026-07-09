import { pastClients } from "@/lib/data";

export default function Marquee() {
  const row = [...pastClients, ...pastClients];

  return (
    <section className="mb-10 relative z-10 border-y border-navy-line/50 bg-navy-deep py-7">
      <div className="mb-5 px-6 lg:px-10">
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-fog-dark">
          Trusted by operators and sponsors nationwide
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-navy-deep to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-navy-deep to-transparent" />
        <div className="flex w-max animate-marquee gap-14">
          {row.map((name, i) => (
            <span
              key={i}
              className="flex items-center gap-14 whitespace-nowrap font-display text-lg text-fog-dark/70"
            >
              {name}
              <span className="h-1 w-1 rounded-full bg-chrome/40" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
