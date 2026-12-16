"use client"

import React from "react"
import ProductPvcSection from "@/components/landing/product-pvc-section"

const features = [
  "QR code exclusivo",
  "Tamanho adulto ajustável",
  "Cores: vermelha ou preta",
  "PVC emborrachado",
  "Sem mensalidade",
]

/** Padrão 1 — faixa plana; âncora principal de compra (`#pedido`). */
export default function ProductStandard(): React.JSX.Element {
  return (
    <ProductPvcSection
      id="pedido"
      eyebrow="Escolha com carinho"
      title="Pulseira HB Tags Padrão 1"
      intro="PVC emborrachado em tamanho adulto, com valor único e QR code exclusivo para cadastrar as informações depois do recebimento."
      modelLabel="Modelo padrão 1"
      heading="Pulseira HB Tags Padrão 1"
      description="Leve, resistente e confortável para o dia a dia. Faixa plana em PVC emborrachado, ajustável no tamanho adulto."
      features={features}
      product="standard1"
      colors={["vermelha", "preta"]}
      mediaByColor={{
        vermelha: { type: "image", src: "/assets/pulseira.JPG" },
        preta: { type: "image", src: "/assets/pulseira-padrao1-preta.JPG" },
      }}
    />
  )
}
