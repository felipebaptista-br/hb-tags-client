"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { messageForApiError, messageFromApiResult } from "@/lib/api-error-messages"
import PostMyTagSuspend from "@/services/tags/POST-me-tag-suspend"

const CONFIRM_PHRASE = "desejo suspender a pulseira"

function matchesConfirmPhrase(value: string): boolean {
  return value.trim().toLowerCase() === CONFIRM_PHRASE
}

export default function SuspendTagDialog({
  tagId,
  open,
  onOpenChange,
  onSuspended,
}: {
  tagId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuspended: () => void
}): React.JSX.Element {
  const [phrase, setPhrase] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const confirmed = matchesConfirmPhrase(phrase)

  function handleOpenChange(next: boolean): void {
    if (pending) {
      return
    }
    if (!next) {
      setPhrase("")
      setError(null)
    }
    onOpenChange(next)
  }

  async function onConfirm(): Promise<void> {
    if (!confirmed || pending) {
      return
    }
    setPending(true)
    setError(null)
    try {
      const response = await PostMyTagSuspend(tagId)
      if (!response.ok) {
        setError(messageFromApiResult(response, "meTagSuspend"))
        return
      }
      setPhrase("")
      onSuspended()
    } catch {
      setError(messageForApiError("network", "meTagSuspend"))
    } finally {
      setPending(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={!pending} className="gap-5 p-6 sm:max-w-md">
        <DialogHeader className="gap-3 pr-8 text-left">
          <DialogTitle>Suspender esta pulseira?</DialogTitle>
          <DialogDescription className="text-left">
            O QR code deixa de mostrar o perfil público. Quem escanear verá que a pulseira está
            suspensa. Você não consegue reativá-la depois. Só o suporte pode reabrir, e isso apaga
            os dados para uma nova ativação.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2">
          <label htmlFor="suspend-confirm-phrase" className="text-sm font-medium text-foreground">
            Para confirmar, escreva:{" "}
            <span className="font-semibold text-brand">{CONFIRM_PHRASE}</span>
          </label>
          <Input
            id="suspend-confirm-phrase"
            value={phrase}
            onChange={(event) => setPhrase(event.target.value)}
            placeholder={CONFIRM_PHRASE}
            autoComplete="off"
            disabled={pending}
            className="h-11 rounded-xl bg-background px-4"
          />
        </div>

        {error ? <p className="text-sm text-destructive">{error}</p> : null}

        <DialogFooter className="-mx-6 -mb-6 gap-3 p-6">
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-xl"
            disabled={pending}
            onClick={() => handleOpenChange(false)}
          >
            Cancelar
          </Button>
          <Button
            type="button"
            disabled={!confirmed || pending}
            className="h-11 rounded-xl bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
            onClick={() => {
              void onConfirm()
            }}
          >
            {pending ? <Spinner /> : null}
            Suspender pulseira
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
