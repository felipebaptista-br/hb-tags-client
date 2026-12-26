"use client"

import React, { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { messageForApiError, messageFromApiResult } from "@/lib/api-error-messages"
import { formatCepDisplay, formatCepInput, isCompleteCep } from "@/lib/cep"
import PostFreteCotacoes from "@/services/frete/POST-frete-cotacoes"
import type { FreightQuote } from "@/types/freight"

const freightFormSchema = z.object({
  cep_destino: z
    .string("Informe um CEP de destino com 8 dígitos.")
    .refine(isCompleteCep, "Informe um CEP de destino com 8 dígitos."),
})

type FreightFormValues = z.infer<typeof freightFormSchema>

const inputClassName = "h-11 rounded-full bg-background px-4"

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
})

function deadlineLabel(days: number): string {
  if (days === 1) {
    return "1 dia útil"
  }
  return `${days} dias úteis`
}

export default function FreightQuoteForm(): React.JSX.Element {
  const [formError, setFormError] = useState<string | null>(null)
  const [quote, setQuote] = useState<FreightQuote | null>(null)
  const form = useForm<FreightFormValues>({
    resolver: zodResolver(freightFormSchema),
    defaultValues: { cep_destino: "" },
  })
  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(data: FreightFormValues): Promise<void> {
    setFormError(null)
    setQuote(null)
    try {
      const response = await PostFreteCotacoes(data.cep_destino)
      if (!response.ok) {
        setFormError(messageFromApiResult(response, "freightQuote"))
        return
      }
      setQuote(response.data)
    } catch {
      setFormError(messageForApiError("network", "freightQuote"))
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <form className="flex flex-col gap-6" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <FieldGroup>
          <Controller
            name="cep_destino"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="frete-cep">CEP de destino</FieldLabel>
                <Input
                  {...field}
                  id="frete-cep"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  placeholder="00000-000"
                  aria-invalid={fieldState.invalid}
                  disabled={isSubmitting}
                  className={inputClassName}
                  onChange={(event) => {
                    field.onChange(formatCepInput(event.target.value))
                  }}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </FieldGroup>

        {formError ? <p className="text-sm text-destructive">{formError}</p> : null}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full rounded-full bg-brand px-5 text-brand-foreground hover:bg-brand-accent sm:w-fit"
        >
          {isSubmitting ? <Spinner /> : null}
          Consultar
        </Button>
      </form>

      {quote ? <QuoteResult quote={quote} /> : null}
    </div>
  )
}

function QuoteResult({ quote }: { quote: FreightQuote }): React.JSX.Element {
  return (
    <section className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <CepCard label="CEP de origem" value={formatCepDisplay(quote.cep_origem)} />
        <CepCard label="CEP de destino" value={formatCepDisplay(quote.cep_destino)} />
      </div>

      {quote.opcoes.length === 0 ? (
        <p className="rounded-2xl bg-background px-5 py-4 text-sm text-foreground/70">
          Nenhuma opção de frete para este CEP.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {quote.opcoes.map((option) => (
            <li
              key={`${option.operador}-${option.modalidade}-${option.nome}`}
              className="flex items-center justify-between gap-4 rounded-2xl bg-background px-5 py-4"
            >
              <div className="min-w-0">
                <p className="font-semibold text-brand">{option.nome}</p>
                <p className="text-sm text-foreground/65">{deadlineLabel(option.prazo_dias)}</p>
              </div>
              <p className="shrink-0 text-base font-semibold text-brand">{money.format(option.valor)}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function CepCard({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <div className="rounded-2xl bg-background px-5 py-4">
      <p className="text-xs font-medium tracking-wide text-foreground/55 uppercase">{label}</p>
      <p className="mt-1 font-semibold text-brand">{value}</p>
    </div>
  )
}
