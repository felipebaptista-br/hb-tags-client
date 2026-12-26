"use client"

import React, { useState } from "react"
import TagDetailsDialog from "@/components/tags/tag-details-dialog"
import { Button } from "@/components/ui/button"
import { getCategoryLabel } from "@/lib/category-labels"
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

export default function TagList({
  tags,
  categories,
}: {
  tags: OwnerTag[]
  categories: Category[]
}): React.JSX.Element {
  const [selected, setSelected] = useState<OwnerTag | null>(null)

  if (tags.length === 0) {
    return (
      <section className="rounded-3xl bg-background px-6 py-16 text-center">
        <h2 className="text-xl font-bold">Nenhuma pulseira ainda</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Quando uma pulseira for vinculada à sua conta, ela aparece aqui.
        </p>
      </section>
    )
  }

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {tags.map((tag) => {
          const categoryName =
            tag.status === "ACTIVATED" && tag.category
              ? getCategoryLabel(tag.category.slug, tag.category.name)
              : null

          return (
            <li key={tag.id} className="min-w-0">
              <article className="flex h-full min-w-0 flex-col gap-4 rounded-3xl bg-background p-5">
                <div className="flex min-w-0 items-center gap-4">
                  <BraceletMark />
                  <div className="min-w-0">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
                        statusBadgeClass[tag.status],
                      )}
                    >
                      {statusLabel[tag.status]}
                    </span>
                    <h2 className="mt-1.5 break-all text-sm font-medium tracking-tight text-foreground">
                      {tag.id}
                    </h2>
                    {categoryName ? (
                      <p className="mt-0.5 text-xs text-muted-foreground">{categoryName}</p>
                    ) : null}
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-auto h-10 rounded-xl"
                  onClick={() => setSelected(tag)}
                >
                  Ver informações
                </Button>
              </article>
            </li>
          )
        })}
      </ul>
      <TagDetailsDialog
        tag={selected}
        categories={categories}
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelected(null)
          }
        }}
      />
    </>
  )
}

function BraceletMark(): React.JSX.Element {
  return (
    <div
      className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-blush"
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="size-12" fill="none">
        <rect x="8" y="26" width="48" height="14" rx="7" fill="#4A080A" />
        <rect x="11" y="29" width="42" height="8" rx="4" fill="#7A0003" />
        <circle cx="32" cy="33" r="13" fill="#ffffff" stroke="#4A080A" strokeWidth="2.2" />
        <rect x="25.2" y="26.2" width="4.4" height="4.4" rx="0.7" fill="#4A080A" />
        <rect x="34.4" y="26.2" width="4.4" height="4.4" rx="0.7" fill="#4A080A" />
        <rect x="25.2" y="35.4" width="4.4" height="4.4" rx="0.7" fill="#4A080A" />
        <rect x="31.1" y="32.1" width="2.4" height="2.4" rx="0.4" fill="#7A0003" />
        <rect x="34.8" y="35.8" width="3.6" height="3.6" rx="0.6" fill="#4A080A" />
      </svg>
    </div>
  )
}
