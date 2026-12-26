"use client"

import React, { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  CalendarDaysIcon,
  ExternalLinkIcon,
  HashIcon,
  ShieldCheckIcon,
  XIcon,
} from "lucide-react"
import ProfileSections from "@/components/tags/profile-sections"
import SuspendTagDialog from "@/components/tags/suspend-tag-dialog"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { getCategoryLabel } from "@/lib/category-labels"
import { buildProfileDisplay } from "@/lib/profile-display"
import type { Category, OwnerTag, TagStatus } from "@/types/tags"
import { cn } from "cn"

const statusLabel: Record<TagStatus, string> = {
  GENERATED: "Inativa",
  ACTIVATED: "Ativa",
  SUSPENDED: "Suspensa",
  LOST: "Perdida",
}

const statusBadgeClass: Record<TagStatus, string> = {
  GENERATED: "bg-muted text-muted-foreground",
  ACTIVATED: "bg-emerald-100 text-emerald-800",
  SUSPENDED: "bg-amber-100 text-amber-900",
  LOST: "bg-destructive/10 text-destructive",
}

export default function TagDetailsDialog({
  tag,
  categories,
  open,
  onOpenChange,
}: {
  tag: OwnerTag | null
  categories: Category[]
  open: boolean
  onOpenChange: (open: boolean) => void
}): React.JSX.Element {
  const [suspendOpen, setSuspendOpen] = useState(false)
  const router = useRouter()

  function handleDetailsOpenChange(next: boolean): void {
    if (!next) {
      setSuspendOpen(false)
    }
    onOpenChange(next)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={handleDetailsOpenChange}>
        <DialogContent
          showCloseButton={false}
          className="max-h-[90vh] gap-0 overflow-hidden bg-cream p-0 max-sm:top-auto max-sm:bottom-0 max-sm:left-1/2 max-sm:w-full max-sm:max-w-none max-sm:translate-y-0 max-sm:rounded-b-none max-sm:max-h-[92dvh] sm:max-w-2xl"
        >
          {tag ? (
            <TagDetailsBody
              tag={tag}
              categories={categories}
              onSuspend={() => setSuspendOpen(true)}
            />
          ) : null}
        </DialogContent>
      </Dialog>
      {tag?.status === "ACTIVATED" ? (
        <SuspendTagDialog
          key={`${tag.id}-${suspendOpen ? "open" : "closed"}`}
          tagId={tag.id}
          open={suspendOpen}
          onOpenChange={setSuspendOpen}
          onSuspended={() => {
            setSuspendOpen(false)
            onOpenChange(false)
            router.refresh()
          }}
        />
      ) : null}
    </>
  )
}

function TagDetailsBody({
  tag,
  categories,
  onSuspend,
}: {
  tag: OwnerTag
  categories: Category[]
  onSuspend: () => void
}): React.JSX.Element {
  const active = tag.status === "ACTIVATED"
  const canActivate = tag.status === "GENERATED"
  const fields = useMemo(() => {
    if (!tag.category) {
      return []
    }
    return (
      categories.find((category) => category.slug === tag.category?.slug)?.fields_schema?.fields ??
      []
    )
  }, [categories, tag.category])
  const display = useMemo(
    () => (active && tag.profile ? buildProfileDisplay(tag.profile, fields) : null),
    [active, fields, tag.profile],
  )
  const categoryName = tag.category
    ? getCategoryLabel(tag.category.slug, tag.category.name)
    : null
  const title = display?.displayName ?? `Pulseira ${tag.id}`

  return (
    <div className="flex max-h-[90vh] flex-col">
      <div className="relative bg-brand px-6 py-5 text-brand-foreground">
        <DialogClose
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute top-3 right-3 text-brand-foreground hover:bg-white/10 hover:text-brand-foreground"
            />
          }
        >
          <XIcon />
          <span className="sr-only">Fechar</span>
        </DialogClose>
        <DialogHeader className="gap-3 pr-8 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium tracking-wide",
                statusBadgeClass[tag.status],
              )}
            >
              {statusLabel[tag.status]}
            </span>
            {categoryName ? (
              <span className="rounded-full border border-brand-foreground/25 px-3 py-1 text-xs text-brand-foreground/90">
                {categoryName}
              </span>
            ) : null}
          </div>
          <DialogTitle className="text-2xl text-brand-foreground">{title}</DialogTitle>
          <DialogDescription className="text-brand-foreground/75">
            Detalhes da pulseira {tag.id}
          </DialogDescription>
        </DialogHeader>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
        {display?.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={display.photoUrl}
            alt={title}
            className="aspect-[16/10] w-full rounded-2xl object-cover ring-1 ring-foreground/5"
          />
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          <MetaCard icon={<HashIcon className="size-4" />} label="Identificador" value={tag.id} />
          <MetaCard
            icon={<ShieldCheckIcon className="size-4" />}
            label="Status"
            value={statusLabel[tag.status]}
          />
          <MetaCard
            icon={<ExternalLinkIcon className="size-4" />}
            label="Link público"
            value={tag.url}
            href={tag.url}
          />
          {active && tag.activated_at ? (
            <MetaCard
              icon={<CalendarDaysIcon className="size-4" />}
              label="Ativada em"
              value={formatActivatedAt(tag.activated_at)}
            />
          ) : null}
        </div>

        {display ? <ProfileSections display={display} variant="cards" /> : null}

        {!active ? (
          <p className="rounded-2xl bg-background px-4 py-3 text-sm text-muted-foreground ring-1 ring-foreground/5">
            {tag.status === "GENERATED"
              ? "Esta pulseira ainda não foi ativada. Use o botão abaixo para cadastrar os dados."
              : "O perfil completo só fica disponível para pulseiras ativas."}
          </p>
        ) : null}
      </div>

      {canActivate ? (
        <div className="border-t border-foreground/5 bg-cream px-6 py-4">
          <Button
            nativeButton={false}
            render={<Link href={`/${tag.id}/activate`} />}
            className="h-11 w-full rounded-xl bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
          >
            Ativar
          </Button>
        </div>
      ) : null}

      {active ? (
        <div className="flex flex-col gap-3 border-t border-foreground/5 bg-cream px-6 py-4">
          <Button
            nativeButton={false}
            render={<Link href={`/${tag.id}/edit`} />}
            className="h-11 w-full rounded-xl bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
          >
            Editar dados
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-11 w-full rounded-xl"
            onClick={onSuspend}
          >
            Suspender pulseira
          </Button>
        </div>
      ) : null}
    </div>
  )
}

function MetaCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href?: string
}): React.JSX.Element {
  return (
    <div className="rounded-2xl bg-background p-4 ring-1 ring-foreground/5">
      <div className="mb-2 flex items-center gap-2 text-brand">
        <span className="flex size-8 items-center justify-center rounded-xl bg-brand/10">{icon}</span>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
      </div>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="break-all text-sm font-medium text-primary underline-offset-2 hover:underline"
        >
          {value}
        </a>
      ) : (
        <p className="break-all text-sm font-medium text-foreground">{value}</p>
      )}
    </div>
  )
}

function formatActivatedAt(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })
}
