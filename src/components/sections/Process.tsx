import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site-config";
import { getImage } from "@/lib/images";

export function Process() {
  const bg = getImage("garageMoody", 1800);

  return (
    <section id="processo" className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div className="absolute inset-0">
        <Image src={bg.src} alt={bg.alt} fill sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />
      </div>
      <div className="grain-overlay" />

      <Container className="relative">
        <SectionHeading
          eyebrow="Como funciona"
          title="Simples do agendamento até a retirada"
          description="Você acompanha cada etapa pelo WhatsApp, sem precisar entender nada de sistema ou aplicativo."
          tone="dark"
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {siteConfig.process.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.06} className="relative">
              <div className="relative border-t border-white/15 pt-6">
                <span className="font-display text-3xl font-bold text-accent">{step.step}</span>
                <h3 className="mt-3 font-display text-xl font-semibold text-paper">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone-300">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
