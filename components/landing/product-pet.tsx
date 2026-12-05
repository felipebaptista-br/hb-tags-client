import React from "react"
import Image from "next/image"
import { CheckIcon } from "lucide-react"
import PresaleCta from "@/components/landing/presale-cta"

const features = [
  "Formato de osso",
  "QR code exclusivo",
  "Identificação para pets",
  "Disponível em breve",
]

export default function ProductPet(): React.JSX.Element {
  return (
    <section id="tag-pet" className="scroll-mt-24 bg-cream py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
              Para quem late e mia
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-brand sm:text-4xl">
              Tag Pet HB Tags
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-foreground/65 lg:text-right">
            Identificação com QR code no formato de osso, para seu pet sempre ter um caminho seguro
            de volta.
          </p>
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-background shadow-sm ring-1 ring-brand/10 lg:grid lg:grid-cols-2">
          <div className="relative flex items-center justify-center bg-cream p-8 sm:p-12">
            <div className="relative w-full max-w-sm">
              <span className="absolute -top-3 left-3 z-20 rounded-full bg-background px-3 py-1 text-xs font-medium text-brand shadow-sm ring-1 ring-brand/10">
                Em breve
              </span>
              <div className="rounded-3xl bg-background p-4 shadow-sm ring-1 ring-brand/10 sm:p-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-white">
                  <Image
                    src="/assets/tag-pet.png"
                    alt="Tag Pet HB Tags em formato de osso"
                    fill
                    sizes="(max-width: 640px) 100vw, 24rem"
                    className="object-contain scale-[1.35]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-5 p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand uppercase">Tag Pet</p>
            <h3 className="font-sans text-2xl font-bold text-brand sm:text-3xl">
              Tag de identificação para pets
            </h3>
            <p className="text-sm text-foreground/70">
              Uma tag em formato de osso com QR code exclusivo. Cadastre os dados do seu pet e
              facilite o retorno para casa.
            </p>
            <ul className="flex flex-col gap-2.5">
              {features.map((feature) => (
                <li key={feature} className="inline-flex items-center gap-2 text-sm text-brand">
                  <CheckIcon className="size-4 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-2">
              <PresaleCta
                product="pet"
                label="Quero a Tag Pet"
                showHint
                hint="Fale conosco no WhatsApp"
                className="h-12 rounded-full bg-brand px-8 text-brand-foreground hover:bg-brand-accent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
