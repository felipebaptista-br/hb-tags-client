"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { forgotPasswordSchema, type ForgotPasswordForm } from "@/schemas/forgot-password"
import { messageForApiError, messageFromApiResult } from "@/lib/api-error-messages"
import PostAuthPasswordForgot from "@/services/auth/POST-auth-password-forgot"

const inputClassName = "h-11 rounded-full bg-background px-4"
const COOLDOWN_STORAGE_KEY = "hb_password_forgot_until"
const COOLDOWN_MS = 60_000

function readCooldownSeconds(now: number): number {
  try {
    const raw = sessionStorage.getItem(COOLDOWN_STORAGE_KEY)
    if (!raw) {
      return 0
    }
    const until = Number(raw)
    if (!Number.isFinite(until) || until <= now) {
      sessionStorage.removeItem(COOLDOWN_STORAGE_KEY)
      return 0
    }
    return Math.ceil((until - now) / 1000)
  } catch {
    return 0
  }
}

function startCooldown(now: number): void {
  try {
    sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(now + COOLDOWN_MS))
  } catch {
    return
  }
}

export default function ForgotPasswordForm({ tagId }: { tagId?: string }): React.JSX.Element {
  const router = useRouter()
  const [formError, setFormError] = useState<string | null>(null)
  const [cooldownSeconds, setCooldownSeconds] = useState(0)
  const form = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  })
  const isSubmitting = form.formState.isSubmitting
  const isBlocked = cooldownSeconds > 0
  const isDisabled = isSubmitting || isBlocked

  useEffect(() => {
    const sync = () => setCooldownSeconds(readCooldownSeconds(Date.now()))
    sync()
    const id = window.setInterval(sync, 1000)
    return () => window.clearInterval(id)
  }, [])

  async function onSubmit(data: ForgotPasswordForm): Promise<void> {
    if (readCooldownSeconds(Date.now()) > 0) {
      return
    }
    setFormError(null)
    try {
      const response = await PostAuthPasswordForgot(data)
      if (!response.ok) {
        setFormError(messageFromApiResult(response, "passwordForgot"))
        return
      }
      const now = Date.now()
      startCooldown(now)
      setCooldownSeconds(readCooldownSeconds(now))
      const params = new URLSearchParams({ email: data.email })
      if (tagId) {
        params.set("tag_id", tagId)
      }
      router.push(`/auth/reset-password?${params.toString()}`)
    } catch {
      setFormError(messageForApiError("network", "passwordForgot"))
    }
  }

  const loginHref = tagId
    ? `/auth/login-account?tag_id=${encodeURIComponent(tagId)}`
    : "/auth/login-account"

  return (
    <form className="flex flex-col gap-6" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Recuperação</p>
        <h2 className="text-3xl font-bold tracking-tight">Esqueci minha senha</h2>
        <p className="text-sm text-muted-foreground">
          Informe o e-mail da conta. Se ela existir e estiver confirmada, enviaremos um código de 6 dígitos.
        </p>
      </div>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="forgot-email">E-mail</FieldLabel>
              <Input
                {...field}
                id="forgot-email"
                type="email"
                autoComplete="email"
                placeholder="voce@exemplo.com"
                aria-invalid={fieldState.invalid}
                disabled={isDisabled}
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
        disabled={isDisabled}
        className="h-11 w-full rounded-full bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
      >
        {isSubmitting ? <Spinner /> : null}
        {isBlocked ? `Aguarde ${cooldownSeconds}s` : "Enviar código"}
      </Button>
      <Link href={loginHref} className="text-sm text-muted-foreground">
        ← Voltar para o login
      </Link>
    </form>
  )
}
