/** Toggle when checkout / cart is ready. */
export const PRESALE_AVAILABLE = false

/** Toggle when newsletter capture is ready. */
export const NEWSLETTER_AVAILABLE = false

/** WhatsApp pré-venda (sem env por enquanto). */
export const WHATSAPP_PRESALE_PHONE = "5511974547520"

export const PRESALE_HINT = "Fale conosco no WhatsApp para garantir sua pré-venda."
export const PRESALE_BAG_HINT = "Pré-venda pelo WhatsApp — fale com a gente."

export const NEWSLETTER_WHATSAPP_MESSAGE =
  "Olá! Quero receber novidades da HB Tags e ficar por perto."

export type PresaleProductKey =
  | "standard1"
  | "standard2"
  | "infantil"
  | "premium"
  | "pet"

export type PresaleColor = "vermelha" | "preta"

const PRESALE_WHATSAPP_BASE: Record<PresaleProductKey, string> = {
  standard1:
    "Olá! Tenho interesse na pré-venda da Pulseira HB Tags Padrão 1 (PVC emborrachado).",
  standard2:
    "Olá! Tenho interesse na pré-venda da Pulseira HB Tags Padrão 2 (PVC com área redonda).",
  infantil:
    "Olá! Tenho interesse na pré-venda da Pulseira HB Tags Infantil (PVC vermelha).",
  premium:
    "Olá! Tenho interesse na pré-venda da Pulseira HB Tags Premium (silicone com placa). Podem me passar mais informações?",
  pet: "Olá! Tenho interesse na pré-venda da Tag Pet HB Tags. Podem me avisar e passar mais informações?",
}

export const PRESALE_WHATSAPP_MESSAGES: Record<PresaleProductKey, string> = {
  standard1: `${PRESALE_WHATSAPP_BASE.standard1} Podem me passar mais informações?`,
  standard2: `${PRESALE_WHATSAPP_BASE.standard2} Podem me passar mais informações?`,
  infantil: `${PRESALE_WHATSAPP_BASE.infantil} Podem me passar mais informações?`,
  premium: PRESALE_WHATSAPP_BASE.premium,
  pet: PRESALE_WHATSAPP_BASE.pet,
}

export function buildPresaleWhatsAppMessage(
  product: PresaleProductKey,
  color?: PresaleColor,
): string {
  const base = PRESALE_WHATSAPP_BASE[product]
  if (color && (product === "standard1" || product === "standard2")) {
    return `${base} Quero a cor ${color}. Podem me passar mais informações?`
  }
  if (product === "premium" || product === "pet") {
    return base
  }
  return `${base} Podem me passar mais informações?`
}

export function presaleWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_PRESALE_PHONE}?text=${encodeURIComponent(message)}`
}
