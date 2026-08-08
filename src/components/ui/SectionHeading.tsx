import { clsx } from "clsx";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div className={clsx("max-w-2xl", isCenter && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal>
          <span
            className={clsx(
              "mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em]",
              tone === "dark" ? "text-accent" : "text-accent-dim"
            )}
          >
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={clsx(
            "text-balance font-display text-[32px] font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[44px]",
            tone === "dark" ? "text-paper" : "text-ink"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p
            className={clsx(
              "mt-4 text-[17px] leading-relaxed",
              tone === "dark" ? "text-stone-300" : "text-stone-400",
              isCenter && "mx-auto"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
