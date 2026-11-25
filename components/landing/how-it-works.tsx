import React from "react"
import Reveal from "@/components/landing/reveal"

const steps = [
  {
    number: "01",
    title: "Escolha",
    description: "Encontre o modelo e a cor que combinam com a rotina.",
  },
  {
    number: "02",
    title: "Cadastre",
    description: "Ao receber, escaneie o QR code e cadastre as informações de quem vai usar.",
  },
  {
    number: "03",
    title: "Use e cuide",
    description: "Pronto. Quem escanear o QR verá a página com as informações cadastradas.",
  },
]

export default function HowItWorks(): React.JSX.Element {
  return (
    <section id="como-funciona" className="scroll-mt-24 bg-brand py-16 text-brand-foreground sm:py-20">
      <Reveal className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-12 lg:px-8">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-foreground/75 uppercase">
            Simples e seguro
          </p>
          <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl">
            Como funciona a pulseira de identificação com QR code.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-brand-foreground/75 sm:text-base">
            Cada pulseira tem um QR code exclusivo. Você cadastra as informações ao receber e, a
            partir daí, qualquer leitura do código abre a página de identificação.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col gap-3 rounded-3xl bg-brand-deep p-5 ring-1 ring-brand-foreground/10"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-accent text-sm font-bold">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-brand-foreground/75">{step.description}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
