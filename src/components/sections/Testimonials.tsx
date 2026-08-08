import { MessageCircleHeart, Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site-config";
import { whatsappLinks } from "@/lib/whatsapp";

export function Testimonials() {
  const hasTestimonials = siteConfig.testimonials.length > 0;

  return (
    <section className="relative bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Depoimentos" title="O que os moradores dizem" tone="light" />

        {hasTestimonials ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.05}>
                <figure className="flex h-full flex-col gap-4 rounded-2xl bg-mist p-6 ring-1 ring-black/5">
                  <Quote className="size-5 text-accent" aria-hidden />
                  <blockquote className="flex-1 text-[15px] leading-relaxed text-ink">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-semibold text-ink">{testimonial.name}</p>
                      <p className="text-stone-400">{testimonial.detail}</p>
                    </div>
                    <div className="flex gap-0.5 text-accent" aria-label={`${testimonial.rating} de 5 estrelas`}>
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="size-3.5 fill-current" aria-hidden />
                      ))}
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-stone-300 bg-mist px-6 py-14 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent-dim">
                <MessageCircleHeart className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <p className="max-w-sm text-[15px] leading-relaxed text-stone-400">
                As primeiras avaliações de moradores vão aparecer aqui em breve. Já usou o serviço? Conte pra gente
                como foi.
              </p>
              <WhatsAppButton href={whatsappLinks.main} variant="secondary" size="md" className="mt-1 ring-1 ring-black/10">
                Enviar minha avaliação
              </WhatsAppButton>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
