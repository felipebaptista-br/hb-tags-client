import React from "react"
import Image from "next/image"
import { CheckIcon } from "lucide-react"
import PresaleCta from "@/components/landing/presale-cta"
import Reveal from "@/components/landing/reveal"

const features = [
  "Couro confortável",
  "Caixa especial inclusa",
  "QR code exclusivo",
  "Mesma função de identificação",
]

export default function ProductPremium(): React.JSX.Element {
  return (
    <section id="premium" className="scroll-mt-24 overflow-hidden bg-brand-deep">
      <Reveal className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">
        <div className="relative flex justify-center">
          <div className="relative w-full max-w-md rotate-[-4deg] overflow-hidden rounded-[1.75rem] bg-cream shadow-2xl">
            <Image
              src="/landing/premium-product.jpg"
              alt="Pulseira Premium de couro HB Tags"
              width={640}
              height={640}
              className="aspect-square w-full object-cover"
            />
            <span className="absolute right-4 bottom-4 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
              Couro
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-5 text-brand-foreground">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-foreground/70 uppercase">
            HB Tags Premium
          </p>
          <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl">
            Pulseira Premium de couro com QR code para presentear.
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-brand-foreground/70 sm:text-base">
            A mesma identificação que cuida, agora em uma pulseira de couro elegante e atemporal.
            Ela chega em uma caixa especial, pronta para presentear alguém importante.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="inline-flex items-center gap-2 text-sm">
                <span className="flex size-5 items-center justify-center rounded-full bg-brand-accent">
                  <CheckIcon className="size-3" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PresaleCta
              label="Conhecer a Premium"
              showHint
              hint="Em breve na pré-venda"
              hintClassName="text-brand-foreground/65"
              className="h-12 rounded-full bg-brand-accent/70 px-6 text-brand-foreground"
            />
            <div>
              <p className="text-[10px] tracking-[0.16em] text-brand-foreground/70 uppercase">Valor fixo</p>
              <p className="text-xl font-bold">R$ 149,90</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
