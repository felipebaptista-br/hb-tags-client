"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import PasswordInput from "@/components/auth/password-input"
import PasswordRulesHint from "@/components/auth/password-rules-hint"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { accountDestination } from "@/lib/session-token"
import { resetPasswordSchema, type ResetPasswordForm } from "@/schemas/reset-password"
import { messageForApiError, messageFromApiResult } from "@/lib/api-error-messages"
import PostAuthPasswordReset from "@/services/auth/POST-auth-password-reset"

const inputClassName = "h-11 rounded-full bg-background px-4"

export default function ResetPasswordForm({
  email,
  tagId,
}: {
  email?: string
  tagId?: string
}): React.JSX.Element {
  const router = useRouter()
  const [formError, setFormError] = useState<string | null>(null)
  const form = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: email ?? "", code: "", new_password: "" },
  })
  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(data: ResetPasswordForm): Promise<void> {
    setFormError(null)
    try {
      const response = await PostAuthPasswordReset(data)
      if (!response.ok) {
        setFormError(messageFromApiResult(response, "passwordReset"))
        return
      }
      router.push(accountDestination(tagId))
    } catch {
      setFormError(messageForApiError("network", "passwordReset"))
    }
  }

  const loginHref = tagId
    ? `/auth/login-account?tag_id=${encodeURIComponent(tagId)}`
    : "/auth/login-account"

  return (
    <form className="flex flex-col gap-6" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Nova senha</p>
        <h2 className="text-3xl font-bold tracking-tight">Redefinir senha</h2>
        <p className="text-sm text-muted-foreground">
          Digite o código de 6 dígitos enviado para o seu e-mail. Ele vale por 15 minutos.
        </p>
      </div>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="reset-email">E-mail</FieldLabel>
              <Input
                {...field}
                id="reset-email"
                type="email"
                autoComplete="email"
                placeholder="voce@exemplo.com"
                aria-invalid={fieldState.invalid}
                disabled={isSubmitting}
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
              <FieldLabel htmlFor="reset-code">Código</FieldLabel>
              <Input
                {...field}
                id="reset-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="000000"
                aria-invalid={fieldState.invalid}
                disabled={isSubmitting}
                className={inputClassName}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="new_password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="reset-password">Nova senha</FieldLabel>
              <PasswordInput
                {...field}
                id="reset-password"
                autoComplete="new-password"
                placeholder="Digite sua senha"
                aria-invalid={fieldState.invalid}
                disabled={isSubmitting}
                className={inputClassName}
              />
              <PasswordRulesHint value={field.value} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      {formError ? <p className="text-sm text-destructive">{formError}</p> : null}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-11 w-full rounded-full bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
      >
        {isSubmitting ? <Spinner /> : null}
        Salvar nova senha
      </Button>
      <Link href={loginHref} className="text-sm text-muted-foreground">
        ← Voltar para o login
      </Link>
    </form>
  )
}
