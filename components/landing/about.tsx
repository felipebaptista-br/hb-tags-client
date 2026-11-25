import React from "react"
import Image from "next/image"
import HBLogo from "@/public/assets/hb-tags-logo-bordo.svg"

export default function About(): React.JSX.Element {
  return (
    <section id="quem-somos" className="scroll-mt-24">
      <div className="grid lg:grid-cols-2">
        <Image
          src="/landing/about-kitchen.jpg"
          alt="Avó e neta juntas na cozinha"
          width={960}
          height={720}
          className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:min-h-[28rem]"
        />
        <div className="flex flex-col justify-center gap-5 bg-blush px-6 py-12 sm:px-10 lg:px-14">
          <Image src={HBLogo} alt="HB Tags" width={56} height={56} className="h-12" />
          <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">Quem somos</p>
          <h2 className="max-w-md font-sans text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            HB Tags: identificação que protege e dá liberdade.
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-brand/80 sm:text-base">
            A HB Tags nasceu de uma preocupação que muitas famílias conhecem: como proteger sem
            limitar? Criamos pulseiras bonitas, confortáveis e fáceis de usar para que cada pessoa
            possa viver o mundo com mais autonomia — e quem ama possa respirar mais tranquilo.
          </p>
        </div>
      </div>
    </section>
  )
}
