import React from "react"
import Image from "next/image"
import Reveal from "@/components/landing/reveal"

const audiences: {
  title: string
  description: string
  image: string
  alt: string
  delay?: string
}[] = [
  {
    title: "Para idosos",
    description: "Mais autonomia para eles. Mais tranquilidade para toda a família.",
    image: "/landing/audience-neuro-new.jpeg",
    alt: "Pessoa idosa usando pulseira de identificação HB Tags",
  },
  {
    title: "Para crianças",
    description: "Identificação discreta para passeios, escola e viagens.",
    image: "/landing/audience-kids-new.jpeg",
    alt: "Criança usando pulseira vermelha infantil HB Tags",
    delay: "delay-100",
  },
  {
    title: "Para neurodivergentes",
    description: "Identificação segura com dados essenciais para quem cuida e acompanha.",
    image: "/landing/audience-elderly-new.jpeg",
    alt: "Pessoa neurodivergente usando pulseira vermelha de identificação HB Tags",
    delay: "delay-150",
  },
  {
    title: "Para pets",
    description: "Seu melhor amigo sempre com um caminho seguro de volta.",
    image: "/landing/audience-pets-new.jpeg",
    alt: "Cachorro com tag de identificação em formato de osso",
    delay: "delay-200",
  },
  {
    title: "Para esportistas",
    description: "Informações essenciais para treinar com mais segurança.",
    image: "/landing/audience-athletes-new.jpeg",
    alt: "Esportista usando pulseira de identificação HB Tags",
    delay: "delay-300",
  },
]

export default function Audiences(): React.JSX.Element {
  return (
    <section id="para-quem" className="scroll-mt-24 bg-cream py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
            Cuidado para cada história
          </p>
          <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-brand sm:text-4xl lg:text-[2.5rem]">
            Pulseira de identificação para cada pessoa e rotina
          </h2>
          <p className="mt-3 text-base text-foreground/65">
            Escolha a pulseira ideal para cada rotina e necessidade.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item) => (
            <li key={item.title}>
              <Reveal delayClassName={item.delay}>
                <div className="overflow-hidden rounded-3xl bg-blush-muted ring-1 ring-brand/5">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={480}
                    height={360}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="flex flex-col gap-2 p-5">
                    <h3 className="text-lg font-semibold text-brand">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/70">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
