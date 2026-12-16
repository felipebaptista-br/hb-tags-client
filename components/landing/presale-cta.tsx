"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import {
  PRESALE_AVAILABLE,
  PRESALE_HINT,
  buildPresaleWhatsAppMessage,
  PRESALE_WHATSAPP_MESSAGES,
  presaleWhatsAppHref,
  type PresaleColor,
  type PresaleProductKey,
} from "@/lib/presale"
import { cn } from "cn"

export default function PresaleCta({
  href = "#pedido",
  label,
  className,
  showHint = false,
  hint = PRESALE_HINT,
  hintClassName,
  product,
  color,
  unavailableLabel = "Pré-venda",
}: {
  href?: string
  label: string
  className?: string
  showHint?: boolean
  hint?: string
  hintClassName?: string
  /** Required for WhatsApp pré-venda when checkout is off. */
  product?: PresaleProductKey
  color?: PresaleColor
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

  const productKey: PresaleProductKey = product ?? "standard1"
  const message = color
    ? buildPresaleWhatsAppMessage(productKey, color)
    : PRESALE_WHATSAPP_MESSAGES[productKey]
  const whatsappHref = presaleWhatsAppHref(message)

  return (
    <div className="inline-flex flex-col gap-1.5">
      <Button
        nativeButton={false}
        render={
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" />
        }
        className={cn(
          "h-12 rounded-full bg-brand-accent px-6 text-brand-foreground hover:bg-brand-accent/90",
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
