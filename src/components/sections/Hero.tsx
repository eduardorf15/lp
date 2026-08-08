"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Container } from "@/components/ui/Container";
import { getImage } from "@/lib/images";
import { whatsappLinks } from "@/lib/whatsapp";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const hero = getImage("hero", 1800);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink"
    >
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        {/* Trocar por foto real do profissional/condomínio quando disponível. */}
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-transparent" />
      <div className="grain-overlay" />

      <motion.div style={{ opacity: contentOpacity }} className="relative z-10 w-full pb-24 pt-40 sm:pb-28 lg:pb-32">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-stone-300 backdrop-blur-sm"
          >
            <MapPin className="size-3.5 text-accent" aria-hidden />
            Lavagem dentro do seu condomínio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-balance font-display text-[40px] font-bold leading-[1.05] tracking-tight text-paper sm:text-5xl lg:text-6xl"
          >
            Seu carro limpo sem sair do condomínio.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-md text-[17px] leading-relaxed text-stone-300 sm:text-lg"
          >
            Agende pelo WhatsApp, acompanhe o serviço e receba o aviso quando estiver pronto.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <WhatsAppButton href={whatsappLinks.main} size="lg" className="w-full sm:w-auto">
              Agendar pelo WhatsApp
            </WhatsAppButton>
            <a
              href="#conveniencia"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-[15px] font-medium text-paper backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              Ver como funciona
            </a>
          </motion.div>
        </Container>
      </motion.div>

      <motion.a
        href="#conveniencia"
        aria-label="Rolar para ver mais"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute inset-x-0 bottom-6 z-10 mx-auto hidden w-fit text-stone-300 sm:flex"
      >
        <motion.span
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="size-6" />
        </motion.span>
      </motion.a>
    </section>
  );
}
