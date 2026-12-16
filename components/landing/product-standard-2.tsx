"use client"

import React from "react"
import ProductPvcSection from "@/components/landing/product-pvc-section"

const features = [
  "QR code em área redonda",
  "Tamanho adulto ajustável",
  "Cores: vermelha ou preta",
  "PVC emborrachado",
  "Sem mensalidade",
]

const redCarousel = [
  {
    src: "/assets/pulseira-padrao.JPG",
    alt: "Pulseira HB Tags Padrão 2 — vista frontal",
  },
  {
    src: "/assets/pulseira-padrao-inclinada-esquerda.JPG",
    alt: "Pulseira HB Tags Padrão 2 — inclinada à esquerda",
  },
  {
    src: "/assets/pulseira-padrao-inclinada-direita.JPG",
    alt: "Pulseira HB Tags Padrão 2 — inclinada à direita",
  },
]

/** Padrão 2 — PVC com área redonda. */
export default function ProductStandard2(): React.JSX.Element {
  return (
    <ProductPvcSection
      id="padrao-2"
      eyebrow="Área redonda"
      title="Pulseira HB Tags Padrão 2"
      intro="Mesma identificação em PVC, com área redonda destacada para o QR code. Disponível nas cores vermelha e preta."
      modelLabel="Modelo padrão 2"
      heading="Pulseira HB Tags Padrão 2"
      description="PVC emborrachado com área redonda para o QR code. Ajustável no tamanho adulto, confortável para o uso diário."
      features={features}
      product="standard2"
      colors={["vermelha", "preta"]}
      mediaByColor={{
        vermelha: { type: "carousel", slides: redCarousel },
        preta: { type: "image", src: "/assets/pulseira-padrao2-preta.JPG" },
      }}
    />
  )
}
