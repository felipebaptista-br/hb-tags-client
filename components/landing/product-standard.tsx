import React from "react"
import Image from "next/image"
import { CheckIcon } from "lucide-react"
import PresaleCta from "@/components/landing/presale-cta"

const features = [
  "QR code exclusivo",
  "Dois tamanhos: adulto e infantil",
  "Cores: vermelha ou preta",
  "PVC emborrachado ajustável",
  "Sem mensalidade",
]

export default function ProductStandard(): React.JSX.Element {
  return (
    <section id="pedido" className="scroll-mt-24 bg-cream py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
              Escolha com carinho
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-brand sm:text-4xl">
              Pulseira HB Tags Padrão
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-foreground/65 lg:text-right">
            Disponível em tamanho adulto e infantil, com valor único e QR code exclusivo para
            cadastrar as informações depois do recebimento.
          </p>
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-background shadow-sm ring-1 ring-brand/10 lg:grid lg:grid-cols-2">
          <div className="relative flex items-center justify-center bg-blush-muted p-8 sm:p-12">
            <span className="absolute top-5 left-5 rounded-full bg-background px-3 py-1 text-xs font-medium text-brand">
              Valor único
            </span>
            <Image
              src="/landing/standard-product.jpg"
              alt="Pulseira HB Tags Padrão vermelha de PVC"
              width={520}
              height={520}
              className="w-full max-w-sm rounded-3xl object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-5 p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand uppercase">
              Modelo padrão
            </p>
            <h3 className="font-sans text-2xl font-bold text-brand sm:text-3xl">
              Pulseira HB Tags Padrão
            </h3>
            <p className="text-sm text-foreground/70">
              Leve, resistente e confortável para o dia a dia. Escolha o tamanho adulto ou infantil,
              ambos ajustáveis.
            </p>
            <ul className="flex flex-col gap-2.5">
              {features.map((feature) => (
                <li key={feature} className="inline-flex items-center gap-2 text-sm text-brand">
                  <CheckIcon className="size-4 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PresaleCta
                label="Fazer pedido"
                showHint
                hint="Em breve na pré-venda"
                className="h-12 rounded-full bg-brand/70 px-8 text-brand-foreground"
              />
              <p className="text-sm font-medium text-brand">
                valor único <span className="text-lg font-bold">R$ 59,90</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
