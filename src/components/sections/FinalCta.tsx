import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { getImage } from "@/lib/images";
import { whatsappLinks } from "@/lib/whatsapp";

export function FinalCta() {
  const bg = getImage("cleanResult", 1800);

  return (
    <section className="relative overflow-hidden bg-ink py-28 sm:py-36">
      <div className="absolute inset-0">
        <Image src={bg.src} alt={bg.alt} fill sizes="100vw" className="object-cover object-center opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/60" />
      </div>
      <div className="grain-overlay" />

      <Container className="relative text-center">
        <Reveal from="none">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Zelo Car Care</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mx-auto mt-4 max-w-lg text-balance font-display text-[34px] font-bold leading-[1.1] tracking-tight text-paper sm:text-5xl">
            Seu carro merece esse cuidado.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-4 max-w-sm text-[17px] leading-relaxed text-stone-300">
            E você não precisa sair do condomínio para isso.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-9">
            <WhatsAppButton href={whatsappLinks.finalCta} size="lg">
              Consultar horários no WhatsApp
            </WhatsAppButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
