"use client";

import { ArrowLeftRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getImage } from "@/lib/images";

export function BeforeAfter() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const draggingRef = useRef(false);

  const before = getImage("beforeDirty", 1400);
  const after = getImage("afterClean", 1400);

  const updateFromClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, ratio)));
  }, []);

  const onPointerDown = (event: React.PointerEvent) => {
    draggingRef.current = true;
    (event.target as HTMLElement).setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const onPointerMove = (event: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 5));
    if (event.key === "ArrowRight") setPosition((p) => Math.min(100, p + 5));
    if (event.key === "Home") setPosition(0);
    if (event.key === "End") setPosition(100);
  };

  return (
    <section className="relative bg-ink py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Transformação"
          title="A diferença fica na lataria"
          description="Arraste para o lado e veja o antes e depois. No celular, é só deslizar o dedo."
          tone="dark"
        />

        <Reveal delay={0.1} className="mt-12">
          <div
            ref={trackRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            className="relative aspect-[4/5] w-full max-w-2xl touch-none select-none overflow-hidden rounded-2xl bg-graphite shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:aspect-[16/10] mx-auto"
          >
            <div className="absolute inset-0">
              <Image
                src={after.src}
                alt={after.alt}
                fill
                sizes="(min-width: 640px) 720px, 100vw"
                className="object-cover"
                draggable={false}
              />
              <span className="absolute bottom-4 right-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-paper backdrop-blur-sm">
                Depois
              </span>
            </div>

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
                src={before.src}
                alt={before.alt}
                fill
                sizes="(min-width: 640px) 720px, 100vw"
                className="object-cover"
                draggable={false}
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-paper backdrop-blur-sm">
                Antes
              </span>
            </div>

            <div
              className="absolute inset-y-0 flex w-0 items-center justify-center"
              style={{ left: `${position}%` }}
            >
              <div className="absolute inset-y-0 w-0.5 bg-paper/90" />
              <div
                role="slider"
                tabIndex={0}
                aria-label="Posição da comparação antes e depois"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(position)}
                onKeyDown={onKeyDown}
                className="relative flex size-11 shrink-0 cursor-grab items-center justify-center rounded-full bg-paper text-ink shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-accent active:cursor-grabbing"
              >
                <ArrowLeftRight className="size-4.5" strokeWidth={2.25} aria-hidden />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
