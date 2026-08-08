"use client";

import { Clock } from "lucide-react";
import Image from "next/image";
import { clsx } from "clsx";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig, type ImageKey } from "@/config/site-config";
import { getImage } from "@/lib/images";
import { whatsappLinks } from "@/lib/whatsapp";

export function Services() {
  return (
    <section id="servicos" className="relative bg-mist py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Serviços"
          title="Escolha o cuidado ideal para o seu carro"
          description="Os valores e a duração podem variar conforme o veículo — confirme os detalhes pelo WhatsApp."
          tone="light"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {siteConfig.services.map((service, index) => {
            const image = getImage(service.image as ImageKey, 900);
            return (
              <Reveal key={service.id} delay={index * 0.05} className="h-full">
                <article
                  className={clsx(
                    "group flex h-full flex-col overflow-hidden rounded-2xl bg-paper shadow-[0_1px_0_0_rgba(0,0,0,0.04)] ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-[0_20px_45px_-20px_rgba(0,0,0,0.25)]",
                    service.featured && "ring-2 ring-accent/70"
                  )}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    {service.featured && (
                      <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink">
                        Mais pedido
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold text-ink">{service.name}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-stone-400">{service.description}</p>

                    <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-4">
                      <div className="flex items-center gap-1.5 text-sm text-stone-400">
                        <Clock className="size-4" aria-hidden />
                        {service.duration}
                      </div>
                      <span className="font-display text-base font-semibold text-ink">{service.price}</span>
                    </div>

                    <WhatsAppButton
                      href={whatsappLinks.service(service.name)}
                      variant="primary"
                      className="mt-5 w-full"
                    >
                      Consultar horários
                    </WhatsAppButton>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
