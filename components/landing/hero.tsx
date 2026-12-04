"use client"

import React from "react"
import Image from "next/image"
import { ArrowRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import Reveal from "@/components/landing/reveal"

export default function Hero(): React.JSX.Element {
  return (
    <section className="relative overflow-hidden bg-blush">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pt-6 pb-14 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pt-4 lg:pb-20">
        <Reveal className="relative z-10 flex flex-col justify-center">
          <div className="w-full max-w-xl">
            <h1 className="font-heading text-4xl font-bold tracking-tight text-brand sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Segurança para quem você ama, sempre que{" "}
              <span className="underline decoration-brand decoration-[3px] underline-offset-[10px]">
                precisar.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-brand/80 sm:text-lg">
              Identificação inteligente com QR code para toda a família, incluindo crianças,
              idosos, esportistas e pets. Deixe os dados de emergência sempre acessíveis e garanta
              que quem você ama receba ajuda rápida quando precisar.
            </p>
            <div className="mt-8">
              <Button
                nativeButton={false}
                render={<a href="#pedido" />}
                className="h-12 rounded-full bg-brand px-8 text-sm font-semibold tracking-wide text-brand-foreground uppercase hover:bg-brand-accent"
              >
                Fazer pedido
                <ArrowRightIcon />
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal
          delayClassName="delay-150"
          className="relative mx-auto flex min-h-[22rem] w-full max-w-lg items-center justify-center sm:min-h-[26rem] lg:max-w-none lg:min-h-[32rem]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 size-[min(92%,24rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 sm:size-[28rem] lg:size-[32rem]"
          />

          <div className="relative z-10 aspect-[2/3] w-full max-w-md drop-shadow-xl">
            <Image
              src="/landing/banner-principal.png"
              alt="Pulseira HB Tags com celular mostrando identificação de emergência"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 28rem"
              className="object-contain object-center"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
