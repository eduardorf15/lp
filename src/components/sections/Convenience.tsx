"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Bell, CalendarCheck, KeyRound, MessageCircleMore, PackageCheck } from "lucide-react";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  {
    icon: MessageCircleMore,
    title: "Chame no WhatsApp",
    description: "Manda uma mensagem contando o que precisa. Sem app para baixar, sem cadastro.",
  },
  {
    icon: CalendarCheck,
    title: "Escolha o horário",
    description: "A gente combina um horário que encaixa na sua rotina, direto na conversa.",
  },
  {
    icon: KeyRound,
    title: "Deixe o carro",
    description: "Deixe o veículo na vaga combinada. Você não precisa sair do condomínio.",
  },
  {
    icon: Bell,
    title: "Receba atualizações",
    description: "Um aviso simples pelo WhatsApp para te manter tranquilo enquanto isso.",
  },
  {
    icon: PackageCheck,
    title: "Busque quando pronto",
    description: "Assim que o carro estiver pronto, você recebe o aviso e pode buscá-lo.",
  },
];

export function Convenience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="conveniencia" className="relative bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Conveniência"
          title="Do primeiro 'oi' até o carro pronto"
          description="Cinco passos simples, todos resolvidos numa conversa de WhatsApp — sem sair de casa."
          tone="light"
        />

        <div ref={sectionRef} className="relative mt-14 max-w-2xl">
          <div className="absolute left-[23px] top-2 bottom-2 w-px bg-stone-300/60 sm:left-[27px]" aria-hidden />
          <motion.div
            className="absolute left-[23px] top-2 bottom-2 w-px origin-top bg-accent sm:left-[27px]"
            style={{ scaleY: lineScale }}
            aria-hidden
          />

          <ol className="relative flex flex-col gap-10 sm:gap-12">
            {STEPS.map((step, index) => (
              <Reveal key={step.title} as="li" delay={index * 0.04} className="relative flex gap-5 sm:gap-6">
                <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-stone-300/70 bg-paper text-ink sm:size-14">
                  <step.icon className="size-5 text-accent-dim sm:size-6" strokeWidth={1.75} aria-hidden />
                </span>
                <div className="pt-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                    Passo {index + 1}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">{step.title}</h3>
                  <p className="mt-1.5 max-w-sm text-[15px] leading-relaxed text-stone-400">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
