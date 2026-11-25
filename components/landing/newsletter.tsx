"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NEWSLETTER_AVAILABLE } from "@/lib/presale"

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

        {sent ? (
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
                required={NEWSLETTER_AVAILABLE}
                disabled={!NEWSLETTER_AVAILABLE}
                aria-disabled={!NEWSLETTER_AVAILABLE}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Seu melhor e-mail"
                className="h-12 rounded-2xl border-transparent bg-background px-4 pr-36 text-brand shadow-none disabled:cursor-not-allowed disabled:opacity-70"
              />
              <Button
                type={NEWSLETTER_AVAILABLE ? "submit" : "button"}
                disabled={!NEWSLETTER_AVAILABLE}
                aria-disabled={!NEWSLETTER_AVAILABLE}
                className="absolute top-1.5 right-1.5 h-9 rounded-full bg-brand/70 px-4 text-brand-foreground opacity-100 disabled:opacity-100"
              >
                {NEWSLETTER_AVAILABLE ? "Quero receber" : "Em breve"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
