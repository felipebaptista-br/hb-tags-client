"use client"

import React from "react"
import Image from "next/image"
import { ArrowRightIcon, CheckIcon, ShieldIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import Reveal from "@/components/landing/reveal"
import HBLogo from "@/public/assets/hb-tags-logo-bordo.svg"

export default function Hero(): React.JSX.Element {
  return (
    <section className="bg-blush">
      <div className="mx-auto grid w-full max-w-6xl px-4 sm:px-6 lg:grid-cols-2 lg:items-stretch lg:gap-10 lg:px-8">
        <Reveal className="flex flex-col justify-center py-12 lg:py-16">
          <div className="w-full max-w-xl">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-background px-3.5 py-1.5 text-sm font-medium text-brand shadow-sm ring-1 ring-black/5">
              <ShieldIcon className="size-3.5" />
              Identificação que cuida
            </span>
            <h1 className="mt-6 font-heading text-5xl font-bold tracking-tight text-brand sm:text-6xl lg:text-[3.75rem] lg:leading-[1.08]">
              Quem você ama,
              <br />
              <span className="text-brand-accent underline decoration-brand-accent decoration-[5px] underline-offset-[10px]">
                sempre perto.
              </span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Pulseiras de identificação com QR code para idosos, crianças, neurodivergentes, pets e
              esportistas.
              Cadastre informações de emergência e ajude quem você ama a voltar para casa com
              segurança.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                nativeButton={false}
                render={<a href="#pedido" />}
                className="h-12 rounded-full bg-brand-accent px-6 text-brand-foreground hover:bg-brand-accent/90"
              >
                Fazer pedido
                <ArrowRightIcon />
              </Button>
              <Button
                nativeButton={false}
                variant="outline"
                render={<a href="#como-funciona" />}
                className="h-12 rounded-full border-brand/30 bg-background px-6 text-brand hover:bg-background hover:text-brand"
              >
                Entenda como funciona
              </Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {["Sem mensalidade", "À prova d’água", "Dados protegidos"].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <CheckIcon className="size-4 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal
          delayClassName="delay-150"
          className="relative min-h-[22rem] self-stretch sm:min-h-[26rem] lg:min-h-full"
        >
          <Image
            src="/landing/hero-family.jpg"
            alt="Família sorrindo junta"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_30%]"
          />
          <div className="absolute bottom-5 left-5 flex max-w-[15rem] items-center gap-3 rounded-2xl bg-background p-3.5 shadow-lg ring-1 ring-black/5 sm:bottom-6 sm:left-6">
            <Image src={HBLogo} alt="" width={40} height={40} className="h-9 w-auto shrink-0" />
            <p className="text-xs font-medium leading-snug text-brand">
              Mais tranquilidade
              <br />
              para viver cada momento
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
