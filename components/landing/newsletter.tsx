"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  NEWSLETTER_AVAILABLE,
  NEWSLETTER_WHATSAPP_MESSAGE,
  presaleWhatsAppHref,
} from "@/lib/presale"

export default function Newsletter(): React.JSX.Element {
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)

  function onSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    if (!NEWSLETTER_AVAILABLE || !email.trim()) {
      return
    }
    setSent(true)
  }

  return (
    <section id="newsletter" className="scroll-mt-24 bg-blush py-12 sm:py-14">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-md">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
            Fique por perto
          </p>
          <h2 className="mt-2 font-sans text-2xl font-bold tracking-tight text-brand sm:text-3xl">
            Conteúdos sobre cuidado, autonomia e segurança.
          </h2>
        </div>

        {!NEWSLETTER_AVAILABLE ? (
          <Button
            nativeButton={false}
            render={
              <a
                href={presaleWhatsAppHref(NEWSLETTER_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="inline-flex h-12 w-full max-w-xl items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 text-white hover:bg-[#20BD5A] sm:w-auto"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-5 shrink-0 fill-current"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
            </svg>
            Falar no WhatsApp
          </Button>
        ) : sent ? (
          <p className="rounded-2xl bg-background px-5 py-4 text-sm font-medium text-brand ring-1 ring-brand/10">
            Obrigado! Em breve você receberá novidades da HB Tags.
          </p>
        ) : (
          <form
            onSubmit={onSubmit}
            className="flex w-full max-w-xl flex-col gap-1.5 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Seu melhor e-mail"
                className="h-12 rounded-2xl border-transparent bg-background px-4 pr-36 text-brand shadow-none"
              />
              <Button
                type="submit"
                className="absolute top-1.5 right-1.5 h-9 rounded-full bg-brand/70 px-4 text-brand-foreground"
              >
                Quero receber
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
