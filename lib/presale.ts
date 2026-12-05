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

export const PRESALE_WHATSAPP_MESSAGES = {
  standard:
    "Olá! Tenho interesse na pré-venda da Pulseira HB Tags Padrão. Podem me passar mais informações?",
  premium:
    "Olá! Tenho interesse na pré-venda da Pulseira HB Tags Premium (silicone com placa). Podem me passar mais informações?",
  pet: "Olá! Tenho interesse na pré-venda da Tag Pet HB Tags. Podem me avisar e passar mais informações?",
} as const

export type PresaleProductKey = keyof typeof PRESALE_WHATSAPP_MESSAGES

export function presaleWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_PRESALE_PHONE}?text=${encodeURIComponent(message)}`
}
