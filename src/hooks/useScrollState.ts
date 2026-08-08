"use client";

import { useEffect, useState } from "react";

type ScrollState = {
  /** true assim que o usuário sai do topo — usado para "vestir" o header. */
  scrolled: boolean;
  /** progresso de leitura da página, 0 a 1. */
  progress: number;
  /** false perto do topo (hero já tem CTA) e perto do rodapé (CTA final já visível). */
  floatingVisible: boolean;
};

const HERO_THRESHOLD = 420;
const FOOTER_SAFE_ZONE = 760;

export function useScrollState(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrolled: false,
    progress: 0,
    floatingVisible: false,
  });

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const scrollY = window.scrollY;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      const distanceFromBottom = max - scrollY;

      setState({
        scrolled: scrollY > 24,
        progress,
        floatingVisible: scrollY > HERO_THRESHOLD && distanceFromBottom > FOOTER_SAFE_ZONE,
      });
      raf = 0;
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return state;
}
