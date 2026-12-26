import type { Metadata } from "next"
import React from "react"
import FreightQuoteForm from "@/components/freight/freight-quote-form"
import SiteFooter from "@/components/landing/site-footer"
import SiteHeader from "@/components/landing/site-header"

export const metadata: Metadata = {
  title: "Frete e entrega — HB Tags",
  description: "Consulte o prazo e o valor do frete informando o CEP de destino.",
}

export default function FretePage(): React.JSX.Element {
  return (
    <div className="bg-cream text-foreground">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">Entrega</p>
        <h1 className="mt-3 font-sans text-3xl font-bold tracking-tight text-brand sm:text-4xl">
          Frete e entrega
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/65 sm:text-base">
          Informe o CEP de destino para ver as opções de frete, o prazo em dias úteis e o valor.
        </p>
        <div className="mt-10">
          <FreightQuoteForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
