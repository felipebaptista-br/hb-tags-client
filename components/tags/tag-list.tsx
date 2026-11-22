"use client"

import React, { useState } from "react"
import TagDetailsDialog from "@/components/tags/tag-details-dialog"
import { Button } from "@/components/ui/button"
import type { Category, OwnerTag, TagStatus } from "@/types/tags"

const statusLabel: Record<TagStatus, string> = {
  GENERATED: "Inativa",
  ACTIVATED: "Ativa",
  SUSPENDED: "Suspensa",
  LOST: "Perdida",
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
        {tags.map((tag) => (
          <li key={tag.id} className="min-w-0">
            <article className="flex h-full min-w-0 flex-col gap-4 rounded-3xl bg-background p-5">
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.16em] text-primary uppercase">
                    {statusLabel[tag.status]}
                  </p>
                  <h2 className="mt-1 break-all text-xl font-bold tracking-tight">{tag.id}</h2>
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
        ))}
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
