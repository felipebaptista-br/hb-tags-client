"use client"

import React from "react"
import ProductPvcSection from "@/components/landing/product-pvc-section"

const features = [
  "QR code exclusivo",
  "Tamanho infantil ajustável",
  "Cor: vermelha",
  "PVC emborrachado",
  "Sem mensalidade",
]

/** Modelo Infantil — mesma foto da pulseira plana em assets. */
export default function ProductInfantil(): React.JSX.Element {
  return (
    <ProductPvcSection
      id="infantil"
      eyebrow="Para os pequenos"
      title="Pulseira HB Tags Infantil"
      intro="Versão infantil em PVC emborrachado vermelho, com medidas menores e QR code exclusivo."
      modelLabel="Modelo infantil"
      heading="Pulseira HB Tags Infantil"
      description="Pensada para pulsos menores: PVC emborrachado vermelho, ajustável e leve para o dia a dia das crianças."
      features={features}
      product="infantil"
      colors={["vermelha"]}
      mediaByColor={{
        vermelha: { type: "image", src: "/assets/pulseira.JPG" },
      }}
    />
  )
}
