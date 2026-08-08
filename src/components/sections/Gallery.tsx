"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getImage } from "@/lib/images";
import type { ImageKey } from "@/config/site-config";

const GALLERY_ITEMS: { key: ImageKey; caption: string }[] = [
  { key: "washFoam", caption: "Espuma ativa antes da lavagem" },
  { key: "microfiberBlack", caption: "Acabamento com microfibra" },
  { key: "interiorBlack", caption: "Interior detalhado" },
  { key: "wheelSpray", caption: "Rodas enxaguadas com cuidado" },
  { key: "steeringWheel", caption: "Atenção a cada detalhe do painel" },
  { key: "microfiberRed", caption: "Lataria com brilho renovado" },
  { key: "reflectionBuilding", caption: "Resultado que reflete o condomínio" },
  { key: "doorHandle", caption: "Cuidado nos detalhes que passam despercebidos" },
];

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)),
    []
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % GALLERY_ITEMS.length)),
    []
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, prev, next]);

  return (
    <section id="galeria" className="relative bg-mist py-20 sm:py-28">
      <Container className="px-0! sm:px-8! lg:px-12!">
        <div className="px-5 sm:px-0">
          <SectionHeading
            eyebrow="Galeria"
            title="Detalhes que fazem a diferença"
            description="Deslize para o lado para ver mais resultados. Toque em qualquer foto para ampliar."
            tone="light"
          />
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:px-0 [&::-webkit-scrollbar]:hidden">
            {GALLERY_ITEMS.map((item, index) => {
              const image = getImage(item.key, 800);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="group relative aspect-[3/4] w-[68vw] shrink-0 snap-start overflow-hidden rounded-2xl bg-graphite text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-[300px]"
                  aria-label={`Ampliar foto: ${item.caption}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 640px) 300px, 68vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-paper">{item.caption}</p>
                </button>
              );
            })}
            <div className="w-1 shrink-0 sm:hidden" aria-hidden />
          </div>
        </Reveal>
      </Container>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Fechar"
              className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-paper hover:bg-white/20"
            >
              <X className="size-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Foto anterior"
              className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-paper hover:bg-white/20 sm:left-4"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Próxima foto"
              className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-paper hover:bg-white/20 sm:right-4"
            >
              <ChevronRight className="size-5" />
            </button>

            <motion.div
              key={openIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl sm:aspect-[4/3] sm:max-w-2xl"
            >
              <Image
                src={getImage(GALLERY_ITEMS[openIndex].key, 1400).src}
                alt={getImage(GALLERY_ITEMS[openIndex].key, 1400).alt}
                fill
                sizes="(min-width: 640px) 720px, 100vw"
                className="object-cover"
              />
              <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 text-sm font-medium text-paper">
                {GALLERY_ITEMS[openIndex].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
