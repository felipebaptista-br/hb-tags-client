"use client"

import React from "react"
import { cn } from "cn"
import type { PresaleColor } from "@/lib/presale"

const OPTIONS: { value: PresaleColor; label: string; swatchClassName: string }[] = [
  {
    value: "vermelha",
    label: "Vermelha",
    swatchClassName: "bg-[#C41E3A]",
  },
  {
    value: "preta",
    label: "Preta",
    swatchClassName: "bg-neutral-900",
  },
]

export default function ProductColorSwatches({
  value,
  onChange,
}: {
  value: PresaleColor
  onChange: (color: PresaleColor) => void
}): React.JSX.Element {
  const selectedLabel = OPTIONS.find((option) => option.value === value)?.label ?? value

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold tracking-[0.14em] text-brand/70 uppercase">
          Escolha a cor
        </p>
        <p className="text-sm font-semibold text-brand">{selectedLabel}</p>
      </div>

      <div className="flex flex-wrap items-center gap-4" role="radiogroup" aria-label="Cor da pulseira">
        {OPTIONS.map((option) => {
          const selected = value === option.value
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={option.label}
              onClick={() => onChange(option.value)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-2.5 transition-colors",
                selected
                  ? "bg-blush ring-2 ring-brand"
                  : "bg-background ring-1 ring-brand/15 hover:bg-blush/50 hover:ring-brand/35",
              )}
            >
              <span
                className={cn(
                  "size-7 shrink-0 rounded-full shadow-sm ring-1 ring-black/10",
                  option.swatchClassName,
                )}
              />
              <span className="text-sm font-medium text-brand">{option.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
