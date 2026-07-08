import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  italicWord?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  italicWord,
  align = "left",
  light = false,
  className,
}: SectionHeadingProps) {
  const parts = italicWord ? title.split(italicWord) : [title];

  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <Reveal variant="fade" duration={0.6}>
        <span className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest2 text-chrome">
          <span className="h-px w-8 bg-chrome/60" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal variant="up" delay={0.08}>
        <h2
          className={cn(
            "font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl",
            light ? "text-white" : "text-white"
          )}
        >
          {italicWord ? (
            <>
              {parts[0]}
              <em className="bg-chrome-gradient bg-[length:200%_auto] bg-clip-text font-normal italic text-transparent animate-shimmer">
                {italicWord}
              </em>
              {parts[1]}
            </>
          ) : (
            title
          )}
        </h2>
      </Reveal>
    </div>
  );
}
