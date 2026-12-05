"use client"

import React, { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { accountDestination } from "@/lib/session-token"
import PostAuthRegister from "@/services/auth/POST-auth-register"
import PostAuthVerifyEmail from "@/services/auth/POST-auth-verify-email"
import PostAuthVerifyEmailResend from "@/services/auth/POST-auth-verify-email-resend"
import { createAccountSchema, type CreateAccount } from "@/schemas/create-account"
import { verifyEmailSchema, type VerifyEmailForm } from "@/schemas/verify-email"

const inputClassName = "h-11 rounded-full bg-background px-4"

const VERIFY_EMAIL_KEY = "hb-tags.verify.email"
const VERIFY_OPEN_KEY = "hb-tags.verify.open"
const VERIFY_RESEND_AT_KEY = "hb-tags.verify.resendAt"
const RESEND_COOLDOWN_MS = 60_000

function readSession(key: string): string | null {
  try {
    return sessionStorage.getItem(key)
  } catch {
    return null
  }
}

function writeSession(key: string, value: string): void {
  try {
    sessionStorage.setItem(key, value)
  } catch {
    /* ignore */
  }
}

function removeSession(...keys: string[]): void {
  try {
    for (const key of keys) {
      sessionStorage.removeItem(key)
    }
  } catch {
    /* ignore */
  }
}

function clearVerifySession(): void {
  removeSession(VERIFY_EMAIL_KEY, VERIFY_OPEN_KEY, VERIFY_RESEND_AT_KEY)
}

function secondsLeft(resendAt: number | null, now: number): number {
  if (resendAt === null) {
    return 0
  }
  return Math.max(0, Math.ceil((resendAt - now) / 1000))
}

export default function CreateAccountForm({ tagId }: { tagId?: string }): React.JSX.Element {
  const router = useRouter()
  const registerInFlight = useRef(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [pendingEmail, setPendingEmail] = useState<string | null>(null)
  const [verifyOpen, setVerifyOpen] = useState(false)
  const [verifyError, setVerifyError] = useState<string | null>(null)
  const [verifyInfo, setVerifyInfo] = useState<string | null>(null)
  const [resendAt, setResendAt] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [isResending, setIsResending] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  const form = useForm<CreateAccount>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      consent: false,
    },
  })
  const verifyForm = useForm<VerifyEmailForm>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: { email: "", code: "" },
  })
  const isSubmitting = form.formState.isSubmitting
  const isVerifying = verifyForm.formState.isSubmitting
  const resendSeconds = secondsLeft(resendAt, now)
  const resendDisabled = isResending || isVerifying || resendSeconds > 0 || !pendingEmail

  useEffect(() => {
    const email = readSession(VERIFY_EMAIL_KEY)
    if (email) {
      setPendingEmail(email)
      verifyForm.reset({ email, code: "" })
      if (readSession(VERIFY_OPEN_KEY) === "1") {
        setVerifyOpen(true)
      }
    }
    const storedResendAt = Number(readSession(VERIFY_RESEND_AT_KEY))
    if (Number.isFinite(storedResendAt) && storedResendAt > Date.now()) {
      setResendAt(storedResendAt)
    }
    setHydrated(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- hydrate once on mount
  }, [])

  useEffect(() => {
    if (resendAt === null || resendAt <= Date.now()) {
      return
    }
    const id = window.setInterval(() => {
      const current = Date.now()
      setNow(current)
      if (current >= resendAt) {
        setResendAt(null)
        removeSession(VERIFY_RESEND_AT_KEY)
      }
    }, 250)
    return () => window.clearInterval(id)
  }, [resendAt])

  function startResendCooldown(): void {
    const nextAt = Date.now() + RESEND_COOLDOWN_MS
    setResendAt(nextAt)
    setNow(Date.now())
    writeSession(VERIFY_RESEND_AT_KEY, String(nextAt))
  }

  function persistPending(email: string, open: boolean): void {
    writeSession(VERIFY_EMAIL_KEY, email)
    writeSession(VERIFY_OPEN_KEY, open ? "1" : "0")
  }

  async function onSubmit(data: CreateAccount): Promise<void> {
    if (registerInFlight.current) {
      return
    }
    registerInFlight.current = true
    setFormError(null)

    try {
      const response = await PostAuthRegister(data)
      if (!response.ok) {
        setFormError(
          response.error === "email_taken"
            ? "Esse e-mail já está cadastrado."
            : "Não foi possível criar a conta. Tente novamente.",
        )
        return
      }
      const email = response.data.email
      setPendingEmail(email)
      persistPending(email, true)
      verifyForm.reset({ email, code: "" })
      setVerifyError(null)
      setVerifyInfo(null)
      startResendCooldown()
      setVerifyOpen(true)
    } catch {
      setFormError("Não foi possível criar a conta. Tente novamente.")
    } finally {
      registerInFlight.current = false
    }
  }

  async function onVerify(data: VerifyEmailForm): Promise<void> {
    setVerifyError(null)
    setVerifyInfo(null)
    try {
      const response = await PostAuthVerifyEmail(data)
      if (!response.ok) {
        setVerifyError(
          response.error === "invalid_code"
            ? "Código inválido ou expirado. Peça um novo com Reenviar código."
            : "Não foi possível confirmar o e-mail. Tente novamente.",
        )
        return
      }
      clearVerifySession()
      router.push(accountDestination(tagId))
    } catch {
      setVerifyError("Não foi possível confirmar o e-mail. Tente novamente.")
    }
  }

  async function onResend(): Promise<void> {
    if (!pendingEmail || resendDisabled) {
      return
    }
    setIsResending(true)
    setVerifyError(null)
    setVerifyInfo(null)
    try {
      const response = await PostAuthVerifyEmailResend({ email: pendingEmail })
      if (!response.ok) {
        setVerifyError("Não foi possível reenviar o código. Tente novamente.")
        return
      }
      verifyForm.setValue("code", "")
      setVerifyInfo("Enviamos um novo código. O anterior não vale mais.")
      startResendCooldown()
    } catch {
      setVerifyError("Não foi possível reenviar o código. Tente novamente.")
    } finally {
      setIsResending(false)
    }
  }

  return (
    <>
      <form
        id="create-account-form"
        className="flex flex-col gap-6"
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
      >
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            Fácil cadastro
          </p>
          <h2 className="text-3xl font-bold tracking-tight">Crie sua conta</h2>
          <p className="text-sm text-muted-foreground">
            Leva só um minuto. Depois, suas informações ficam protegidas e sempre acessíveis.
          </p>
        </div>
        <FieldGroup>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="create-account-name">Seu nome</FieldLabel>
                <Input
                  {...field}
                  id="create-account-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Como podemos chamar você?"
                  aria-invalid={fieldState.invalid}
                  disabled={isSubmitting}
                  className={inputClassName}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="create-account-email">E-mail</FieldLabel>
                <Input
                  {...field}
                  id="create-account-email"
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
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="create-account-password">Senha</FieldLabel>
                <Input
                  {...field}
                  id="create-account-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Mínimo de 8 caracteres"
                  aria-invalid={fieldState.invalid}
                  disabled={isSubmitting}
                  className={inputClassName}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            name="consent"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="create-account-consent"
                    checked={field.value}
                    onCheckedChange={(checked) => field.onChange(checked === true)}
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldLabel htmlFor="create-account-consent">
                    Aceito os termos para criar minha conta
                  </FieldLabel>
                </div>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </FieldGroup>
        {formError ? <p className="text-sm text-destructive">{formError}</p> : null}
        <Button
          type="submit"
          form="create-account-form"
          disabled={isSubmitting}
          className="h-11 w-full rounded-full bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
        >
          {isSubmitting ? <Spinner /> : null}
          Criar minha conta
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Já tem uma conta?{" "}
          <Link
            href={
              tagId
                ? `/auth/login-account?tag_id=${encodeURIComponent(tagId)}`
                : "/auth/login-account"
            }
            className="font-medium text-primary"
          >
            Entrar
          </Link>
        </p>
        <Link href="/" className="text-sm text-muted-foreground">
          ← Voltar para a loja
        </Link>
        {hydrated && pendingEmail && !verifyOpen ? (
          <button
            type="button"
            className="cursor-pointer text-sm font-medium text-primary"
            onClick={() => {
              persistPending(pendingEmail, true)
              setVerifyOpen(true)
            }}
          >
            Digitar o código
          </button>
        ) : null}
      </form>
      <Dialog
        open={verifyOpen}
        onOpenChange={(open) => {
          if (!open && (isVerifying || isResending)) {
            return
          }
          setVerifyOpen(open)
          if (pendingEmail) {
            persistPending(pendingEmail, open)
          } else {
            writeSession(VERIFY_OPEN_KEY, open ? "1" : "0")
          }
        }}
      >
        <DialogContent showCloseButton={!isVerifying && !isResending}>
          <DialogHeader>
            <DialogTitle>Digite o código</DialogTitle>
            <DialogDescription>
              Enviamos um código de 6 dígitos para {pendingEmail}. Ele vale por 15 minutos.
            </DialogDescription>
          </DialogHeader>
          <form
            className="flex flex-col gap-4"
            onSubmit={verifyForm.handleSubmit(onVerify)}
            noValidate
          >
            <input type="hidden" {...verifyForm.register("email")} />
            <Controller
              name="code"
              control={verifyForm.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="create-account-code">Código</FieldLabel>
                  <Input
                    {...field}
                    id="create-account-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="000000"
                    aria-invalid={fieldState.invalid}
                    disabled={isVerifying || isResending}
                    className={inputClassName}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            {verifyInfo ? <p className="text-sm text-muted-foreground">{verifyInfo}</p> : null}
            {verifyError ? <p className="text-sm text-destructive">{verifyError}</p> : null}
            <Button
              type="submit"
              disabled={isVerifying || isResending}
              className="h-11 w-full rounded-full bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
            >
              {isVerifying ? <Spinner /> : null}
              Confirmar e-mail
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={resendDisabled}
              className="h-11 w-full rounded-full"
              onClick={() => {
                void onResend()
              }}
            >
              {isResending ? <Spinner /> : null}
              {resendSeconds > 0
                ? `Reenviar código (${resendSeconds}s)`
                : "Reenviar código"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
