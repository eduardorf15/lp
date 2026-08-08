"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Atraso em segundos, útil para escalonar itens de uma lista. */
  delay?: number;
  /** Direção do deslocamento de entrada. */
  from?: "bottom" | "left" | "right" | "none";
  as?: "div" | "li";
};

const DISTANCE = 28;

function buildVariants(from: RevealProps["from"], reduced: boolean, delay: number): Variants {
  if (reduced || from === "none") {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.4, ease: "easeOut", delay } },
    };
  }

  const offset =
    from === "left"
      ? { x: -DISTANCE }
      : from === "right"
        ? { x: DISTANCE }
        : { y: DISTANCE };

  return {
    hidden: { opacity: 0, ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay },
    },
  };
}

/** Revela o conteúdo com fade + leve deslocamento quando entra na viewport. Respeita prefers-reduced-motion. */
export function Reveal({ children, className, delay = 0, from = "bottom", as = "div" }: RevealProps) {
  const reduced = useReducedMotion();
  const variants = buildVariants(from, Boolean(reduced), delay);
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -80px 0px", amount: 0 }}
      variants={variants}
    >
      {children}
    </Component>
  );
}
