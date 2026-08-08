import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site-config";

export function Faq() {
  return (
    <section id="faq" className="relative bg-mist py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Perguntas frequentes" title="Antes de chamar no WhatsApp" tone="light" />

        <Reveal delay={0.1} className="mt-12 max-w-2xl">
          <Accordion items={siteConfig.faq} />
        </Reveal>
      </Container>
    </section>
  );
}
