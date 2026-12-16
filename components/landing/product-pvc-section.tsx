"use client"

import React, { useMemo, useState } from "react"
import Image from "next/image"
import { CheckIcon } from "lucide-react"
import PresaleCta from "@/components/landing/presale-cta"
import ProductColorSwatches from "@/components/landing/product-color-swatches"
import ProductStandardCarousel, {
  type CarouselSlide,
} from "@/components/landing/product-standard-carousel"
import type { PresaleColor, PresaleProductKey } from "@/lib/presale"

export type PvcColorMedia = {
  type: "image"
  src: string
} | {
  type: "carousel"
  slides: CarouselSlide[]
}

export default function ProductPvcSection({
  id,
  eyebrow,
  title,
  intro,
  modelLabel,
  heading,
  description,
  features,
  product,
  colors,
  mediaByColor,
  badge = "Valor único",
  price = "R$ 69,90",
}: {
  id: string
  eyebrow: string
  title: string
  intro: string
  modelLabel: string
  heading: string
  description: string
  features: string[]
  product: PresaleProductKey
  colors: PresaleColor[]
  mediaByColor: Partial<Record<PresaleColor, PvcColorMedia>>
  badge?: string
  price?: string
}): React.JSX.Element {
  const defaultColor: PresaleColor = colors.includes("vermelha") ? "vermelha" : colors[0]
  const [color, setColor] = useState<PresaleColor>(defaultColor)
  const showSwatches = colors.length > 1

  const media = useMemo((): PvcColorMedia => {
    return (
      mediaByColor[color] ??
      mediaByColor.vermelha ?? {
        type: "image",
        src: "/assets/pulseira.JPG",
      }
    )
  }, [color, mediaByColor])

  return (
    <section id={id} className="scroll-mt-24 bg-cream py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">{eyebrow}</p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-brand sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-foreground/65 lg:text-right">{intro}</p>
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-background shadow-sm ring-1 ring-brand/10 lg:grid lg:grid-cols-2">
          <div className="relative flex items-center justify-center bg-cream p-8 sm:p-12">
            <div className="relative w-full max-w-sm">
              <span className="absolute -top-3 left-3 z-20 rounded-full bg-background px-3 py-1 text-xs font-medium text-brand shadow-sm ring-1 ring-brand/10">
                {badge}
              </span>
              {media.type === "carousel" ? (
                <ProductStandardCarousel slides={media.slides} />
              ) : (
                <div className="rounded-3xl bg-background p-4 shadow-sm ring-1 ring-brand/10 sm:p-5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-white">
                    <Image
                      src={media.src}
                      alt={`${heading} — cor ${color}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 24rem"
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-5 p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand uppercase">
              {modelLabel}
            </p>
            <h3 className="font-sans text-2xl font-bold text-brand sm:text-3xl">{heading}</h3>
            <p className="text-sm text-foreground/70">{description}</p>
            <ul className="flex flex-col gap-2.5">
              {features.map((feature) => (
                <li key={feature} className="inline-flex items-center gap-2 text-sm text-brand">
                  <CheckIcon className="size-4 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            {showSwatches ? (
              <ProductColorSwatches value={color} onChange={setColor} />
            ) : null}

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PresaleCta
                product={product}
                color={showSwatches ? color : colors[0]}
                label="Fazer pedido"
                showHint
                hint="Fale conosco no WhatsApp"
                className="h-12 rounded-full bg-brand px-8 text-brand-foreground hover:bg-brand-accent"
              />
              <p className="text-sm font-medium text-brand">
                valor único <span className="text-lg font-bold">{price}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
