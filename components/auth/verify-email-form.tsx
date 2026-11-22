"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { accountDestination } from "@/lib/session-token"
import { verifyEmailSchema, type VerifyEmailForm } from "@/schemas/verify-email"
import PostAuthVerifyEmail from "@/services/auth/POST-auth-verify-email"

const inputClassName = "h-11 rounded-full bg-background px-4"

export default function VerifyEmailForm({
  email,
  tagId,
}: {
  email?: string
  tagId?: string
}): React.JSX.Element {
  const router = useRouter()
  const [formError, setFormError] = useState<string | null>(null)
  const form = useForm<VerifyEmailForm>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: { email: email ?? "", code: "" },
  })

  async function onSubmit(data: VerifyEmailForm): Promise<void> {
    setFormError(null)
    try {
      const response = await PostAuthVerifyEmail(data)
      if (!response.ok) {
        setFormError(
          response.error === "invalid_code"
            ? "O código não é válido."
            : "Não foi possível confirmar o e-mail. Tente novamente.",
        )
        return
      }
      router.push(accountDestination(tagId))
    } catch {
      setFormError("Não foi possível confirmar o e-mail. Tente novamente.")
    }
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Confirme seu e-mail</p>
        <h2 className="text-3xl font-bold tracking-tight">Digite o código</h2>
        <p className="text-sm text-muted-foreground">
          Enviamos um código de 6 dígitos para o seu e-mail. Ele vale por 15 minutos.
        </p>
      </div>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="verify-email">E-mail</FieldLabel>
              <Input
                {...field}
                id="verify-email"
                type="email"
                autoComplete="email"
                placeholder="voce@exemplo.com"
                aria-invalid={fieldState.invalid}
                className={inputClassName}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="code"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="verify-code">Código</FieldLabel>
              <Input
                {...field}
                id="verify-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="000000"
                aria-invalid={fieldState.invalid}
                className={inputClassName}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      {formError ? <p className="text-sm text-destructive">{formError}</p> : null}
      <Button
        type="submit"
        className="h-11 w-full rounded-full bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
      >
        Confirmar e-mail
      </Button>
      <Link href="/auth/login-account" className="text-sm text-muted-foreground">
        ← Voltar para o login
      </Link>
    </form>
  )
}
