import { clsx } from "clsx";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

type WhatsAppButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
  icon?: "whatsapp" | "arrow" | "none";
};

const variants = {
  primary:
    "bg-accent text-ink hover:bg-accent-light active:bg-accent-light shadow-[0_8px_30px_-8px_rgba(201,163,92,0.55)]",
  secondary:
    "bg-paper text-ink hover:bg-white active:bg-white shadow-[0_8px_30px_-8px_rgba(0,0,0,0.25)]",
  ghost:
    "bg-white/10 text-paper backdrop-blur-sm border border-white/25 hover:bg-white/15 active:bg-white/20",
};

const sizes = {
  md: "h-13 px-6 text-[15px] gap-2",
  lg: "h-14 px-7 text-base gap-2.5",
};

/** CTA padrão do site: sempre leva ao WhatsApp, com toque grande e feedback visual no tap. */
export function WhatsAppButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  icon = "whatsapp",
}: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        "group inline-flex items-center justify-center rounded-full font-medium tracking-tight",
        "transition-all duration-200 ease-out active:scale-[0.97]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {icon === "whatsapp" && <MessageCircle className="size-[1.1em] shrink-0" strokeWidth={2.25} aria-hidden />}
      <span>{children}</span>
      {icon === "arrow" && (
        <ArrowUpRight
          className="size-[1.1em] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2.25}
          aria-hidden
        />
      )}
    </a>
  );
}
