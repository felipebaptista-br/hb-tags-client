import React from "react"
import { CheckIcon } from "lucide-react"

const items = [
  "Compra 100% segura",
  "Pulseiras disponíveis em estoque",
  "Atendimento humanizado",
  "Fácil cadastro",
]

export default function TrustBar(): React.JSX.Element {
  return (
    <section className="border-y border-black/5 bg-white">
      <ul className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-4 sm:px-6 lg:justify-between lg:px-8">
        {items.map((item) => (
          <li key={item} className="inline-flex items-center gap-2 text-sm font-medium text-brand">
            <CheckIcon className="size-4 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
