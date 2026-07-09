import Image from "next/image";

type DealLogoProps = {
  name: string;
  src?: string;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

/**
 * Client logo slot for a portfolio card. Pass `src` (a path under /public,
 * e.g. "/portfolio/logos/casa-verde.png") once you have a real logo — until
 * then this renders a dashed-border monogram placeholder so the layout
 * reads intentionally rather than looking broken or empty.
 */
export default function DealLogo({ name, src }: DealLogoProps) {
  if (src) {
    return (
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-navy-line/60 bg-white/5">
        <Image
          src={src}
          alt={`${name} logo`}
          fill
          className="object-contain p-2"
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-dashed border-navy-line/70 bg-navy-deep/40 font-mono text-xs font-medium tracking-wide text-fog-dark"
      title="Logo placeholder — add a real client logo via the `logo` field in lib/data.ts"
    >
      {getInitials(name)}
    </div>
  );
}
