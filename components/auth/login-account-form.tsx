"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import PasswordInput from "@/components/auth/password-input"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { messageForApiError, messageFromApiResult } from "@/lib/api-error-messages"
import { accountDestination } from "@/lib/session-token"
import { loginAccountSchema, type LoginAccountForm } from "@/schemas/login-account"
import PostAuthLogin from "@/services/auth/POST-auth-login"

const inputClassName = "h-11 rounded-full bg-background px-4"

export default function LoginAccountForm({ tagId }: { tagId?: string }): React.JSX.Element {
  const router = useRouter()
  const [formError, setFormError] = useState<string | null>(null)
  const [redirecting, setRedirecting] = useState(false)
  const form = useForm<LoginAccountForm>({
    resolver: zodResolver(loginAccountSchema),
    defaultValues: { email: "", password: "" },
  })
  const isBusy = form.formState.isSubmitting || redirecting

  async function onSubmit(data: LoginAccountForm): Promise<void> {
    setFormError(null)
    try {
      const response = await PostAuthLogin(data)
      if (!response.ok) {
        setFormError(messageFromApiResult(response, "login"))
        return
      }
      setRedirecting(true)
      router.push(accountDestination(tagId))
    } catch {
      setFormError(messageForApiError("network", "login"))
    }
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Boas-vindas</p>
        <h2 className="text-3xl font-bold tracking-tight">Entre na sua conta</h2>
        <p className="text-sm text-muted-foreground">
          Acesse seus dados com segurança e acompanhe sua experiência com a HB Tags.
        </p>
      </div>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="login-email">E-mail</FieldLabel>
              <Input
                {...field}
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="voce@exemplo.com"
                aria-invalid={fieldState.invalid}
                disabled={isBusy}
                className={inputClassName}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="login-password">Senha</FieldLabel>
              <PasswordInput
                {...field}
                id="login-password"
                autoComplete="current-password"
                placeholder="Informe sua senha"
                aria-invalid={fieldState.invalid}
                disabled={isBusy}
                className={inputClassName}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      <p className="text-right text-sm">
        <Link
          href={
            tagId
              ? `/auth/forgot-password?tag_id=${encodeURIComponent(tagId)}`
              : "/auth/forgot-password"
          }
          className="font-medium text-primary"
        >
          Esqueci minha senha
        </Link>
      </p>
      {formError ? <p className="text-sm text-destructive">{formError}</p> : null}
      <Button
        type="submit"
        disabled={isBusy}
        className="h-11 w-full rounded-full bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
      >
        {isBusy ? <Spinner /> : null}
        Entrar na minha conta
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Ainda não tem cadastro?{" "}
        <Link
          href={tagId ? `/auth/create-account?tag_id=${encodeURIComponent(tagId)}` : "/auth/create-account"}
          className="font-medium text-primary"
        >
          Criar conta
        </Link>
      </p>
      <Link href="/" className="text-sm text-muted-foreground">
        ← Voltar para a loja
      </Link>
    </form>
  )
}
