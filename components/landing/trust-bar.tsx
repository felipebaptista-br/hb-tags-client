import React from "react"
import { CheckIcon } from "lucide-react"

const items = [
  "Compra 100% segura",
  "Pulseiras disponíveis em estoque",
  "Atendimento humanizado",
  "Fácil cadastro",
]

/** Two passes so each half of the track is wide enough on large screens. */
const trackItems = [...items, ...items, ...items]

function TrustItems({ ariaHidden = false }: { ariaHidden?: boolean }): React.JSX.Element {
  return (
    <ul
      className="flex shrink-0 items-center gap-28 px-10"
      aria-hidden={ariaHidden || undefined}
    >
      {trackItems.map((item, index) => (
        <li
          key={`${item}-${index}`}
          className="inline-flex shrink-0 items-center gap-2 text-sm font-medium whitespace-nowrap text-brand"
        >
          <CheckIcon className="size-4 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function TrustBar(): React.JSX.Element {
  return (
    <section className="border-y border-black/5 bg-white py-4" aria-label="Diferenciais">
      <div className="overflow-hidden">
        <div className="animate-trust-marquee flex w-max">
          <TrustItems />
          <TrustItems ariaHidden />
        </div>
      </div>
    </section>
  )
}
