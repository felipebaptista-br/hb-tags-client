"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { PRESALE_AVAILABLE, PRESALE_HINT } from "@/lib/presale"
import { cn } from "cn"

export default function PresaleCta({
  href = "#pedido",
  label,
  className,
  showHint = false,
  hint = PRESALE_HINT,
  hintClassName,
  unavailableLabel = "Em breve",
}: {
  href?: string
  label: string
  className?: string
  showHint?: boolean
  hint?: string
  hintClassName?: string
  unavailableLabel?: string
}): React.JSX.Element {
  if (PRESALE_AVAILABLE) {
    return (
      <Button
        nativeButton={false}
        render={<a href={href} />}
        className={cn(
          "h-12 rounded-full bg-brand-accent px-6 text-brand-foreground hover:bg-brand-accent/90",
          className,
        )}
      >
        {label}
      </Button>
    )
  }

  return (
    <div className="inline-flex flex-col gap-1.5">
      <Button
        type="button"
        disabled
        aria-disabled
        title={hint}
        className={cn(
          "h-12 cursor-not-allowed rounded-full bg-brand-accent/70 px-6 text-brand-foreground opacity-100 disabled:opacity-100",
          className,
        )}
      >
        {unavailableLabel}
      </Button>
      {showHint ? (
        <p className={cn("text-xs text-muted-foreground", hintClassName)}>{hint}</p>
      ) : null}
    </div>
  )
}
