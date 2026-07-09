import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Deal } from "@/lib/data";
import DealLogo from "./DealLogo";

export default function DealCard({ deal }: { deal: Deal }) {
  return (
    <div
      data-cursor-hover
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-navy-line/60 bg-navy-card/60 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-chrome/40 hover:bg-navy-card"
    >
      {/* Background image slot — a real photo sits here at low opacity
          behind the text once `backgroundImage` is set in lib/data.ts.
          Until then, a subtle pinstripe texture fills the spot so the
          card still reads as intentional rather than empty. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
        {deal.backgroundImage ? (
          <Image
            src={deal.backgroundImage}
            alt=""
            fill
            className="object-cover opacity-70 transition-opacity duration-500 "
          />
        ) : (
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, rgba(183,194,202,0.6) 0px, rgba(183,194,202,0.6) 1px, transparent 1px, transparent 14px)",
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-card/10 via-navy-card/65 to-navy-card" />
      </div>

      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-chrome/0 blur-2xl transition-all duration-500 group-hover:bg-chrome/10" />

      <div className="relative flex items-start justify-between">
        <DealLogo name={deal.name} src={deal.logo} />
        <div className="flex flex-col items-end gap-3">
          <span className="font-mono text-[11px] text-fog-dark">
            TXN.{deal.id}
          </span>
          <ArrowUpRight
            size={18}
            className="text-fog-dark transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-chrome"
          />
        </div>
      </div>

      <div className="relative mt-8">
        <h3 className="font-display text-xl font-bold leading-snug text-white">
          {deal.name}
        </h3>
        <p className="mt-1.5 text-sm text-fog">{deal.sector}</p>

        {/* Chromatic highlight badge — location, timeline, a growth metric,
            whatever's most compelling for this particular deal. */}
        {deal.highlight && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-chrome/25 bg-navy-deep/40 px-3 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-chrome-gradient" />
            <span className="font-mono text-[10px] uppercase tracking-wide text-fog-dark">
              {deal.highlight.label}
            </span>
            <span className="font-mono text-[10px] font-medium text-chrome-light">
              {deal.highlight.value}
            </span>
          </div>
        )}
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
  );
}
