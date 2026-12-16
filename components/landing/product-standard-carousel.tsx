"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { cn } from "cn"

export type CarouselSlide = {
  src: string
  alt: string
}

const defaultSlides: CarouselSlide[] = [
  {
    src: "/assets/pulseira-padrao.JPG",
    alt: "Pulseira HB Tags Padrão 2 — vista frontal",
  },
  {
    src: "/assets/pulseira-padrao-inclinada-esquerda.JPG",
    alt: "Pulseira HB Tags Padrão 2 — inclinada à esquerda",
  },
  {
    src: "/assets/pulseira-padrao-inclinada-direita.JPG",
    alt: "Pulseira HB Tags Padrão 2 — inclinada à direita",
  },
]

const AUTOPLAY_MS = 4000

export default function ProductStandardCarousel({
  slides = defaultSlides,
}: {
  slides?: CarouselSlide[]
}): React.JSX.Element {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    setIndex(0)
  }, [slides])

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(media.matches)
    const onChange = (): void => setReduceMotion(media.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (paused || reduceMotion || slides.length <= 1) {
      return
    }
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [paused, reduceMotion, slides.length])

  function goTo(next: number): void {
    setIndex((next + slides.length) % slides.length)
  }

  const showControls = slides.length > 1

  return (
    <div
      className="relative w-full max-w-sm rounded-3xl bg-background p-4 shadow-sm ring-1 ring-brand/10 sm:p-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false)
        }
      }}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-white">
        {slides.map((slide, slideIndex) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(max-width: 640px) 100vw, 24rem"
            className={cn(
              "object-contain transition-opacity duration-700 ease-out",
              slideIndex === index ? "opacity-100" : "pointer-events-none opacity-0",
            )}
            priority={slideIndex === 0}
          />
        ))}

        {showControls ? (
          <>
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={() => goTo(index - 1)}
              className="absolute top-1/2 left-2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand shadow-sm ring-1 ring-black/5 transition-colors hover:bg-cream"
            >
              <ChevronLeftIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Próxima foto"
              onClick={() => goTo(index + 1)}
              className="absolute top-1/2 right-2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand shadow-sm ring-1 ring-black/5 transition-colors hover:bg-cream"
            >
              <ChevronRightIcon className="size-4" />
            </button>
          </>
        ) : null}
      </div>

      {showControls ? (
        <div className="mt-4 flex items-center justify-center gap-2">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Ir para foto ${slideIndex + 1}`}
              aria-current={slideIndex === index}
              onClick={() => goTo(slideIndex)}
              className={cn(
                "h-2 rounded-full transition-all",
                slideIndex === index ? "w-6 bg-brand" : "w-2 bg-brand/30 hover:bg-brand/50",
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}
