import React from "react"
import Reveal from "@/components/landing/reveal"

const models = [
  {
    title: "Padrão 1",
    items: [
      "Material: PVC emborrachado, alta resistência, atóxico",
      "Identificação: QR code (faixa plana)",
      "Cores: vermelha ou preta",
      "Tamanho: adulto ajustável — reta 25 cm (ajuste de 17 cm a 23 cm)",
      "Peso: muito leve e confortável",
    ],
  },
  {
    title: "Padrão 2",
    items: [
      "Material: PVC emborrachado, alta resistência, atóxico",
      "Identificação: QR code em área redonda",
      "Cores: vermelha ou preta",
      "Tamanho: adulto ajustável — reta 25 cm (ajuste de 17 cm a 23 cm)",
      "Peso: muito leve e confortável",
    ],
  },
  {
    title: "Infantil",
    items: [
      "Material: PVC emborrachado, alta resistência, atóxico",
      "Identificação: QR code",
      "Cor: vermelha",
      "Tamanho: ajustável — reta 21,8 cm (ajuste de 14,7 cm a 19,2 cm)",
      "Peso: muito leve e confortável",
    ],
  },
  {
    title: "Premium",
    items: [
      "Material: silicone preto + placa em aço inoxidável (QR gravado), atóxicos",
      "Identificação: QR code",
      "Cor: pulseira preta e placa prateada",
      "Tamanho: ajustável (fecho de encaixe) — 20,5 cm, espessura 10 mm",
      "Peso: muito leve e confortável",
    ],
  },
  {
    title: "Tag Pet",
    items: ["Tag de identificação no formato de osso", "Disponível em breve"],
  },
]

export default function Specs(): React.JSX.Element {
  return (
    <section id="especificacoes" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
              Detalhes do produto
            </p>
            <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-brand sm:text-4xl">
              Especificações técnicas
            </h2>
            <p className="mt-3 text-base text-foreground/65">
              Medidas, materiais e acabamentos de cada modelo HB Tags.
            </p>
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {models.map((model, index) => (
            <li key={model.title}>
              <Reveal delayClassName={index % 2 === 1 ? "delay-100" : undefined}>
                <div className="h-full rounded-3xl bg-cream p-6 ring-1 ring-brand/10 sm:p-7">
                  <h3 className="text-lg font-semibold text-brand">{model.title}</h3>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {model.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm leading-relaxed text-foreground/70 before:mr-2 before:text-brand before:content-['•']"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
