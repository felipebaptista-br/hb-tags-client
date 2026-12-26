import React, { Suspense } from "react"
import TagCardSkeleton from "@/components/tags/tag-card-skeleton"
import TagList from "@/components/tags/tag-list"
import { messageFromApiResult } from "@/lib/api-error-messages"
import GetCategories from "@/services/tags/GET-categories"
import GetMyTags from "@/services/tags/GET-me-tags"

export default function HomePage(): React.JSX.Element {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 pb-12">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Sua conta</p>
        <h1 className="text-3xl font-bold tracking-tight">Pulseiras</h1>
        <p className="text-sm text-muted-foreground">
          Acompanhe o status de cada pulseira e veja os dados que ela guarda.
        </p>
      </div>
      <Suspense fallback={<TagListSkeleton />}>
        <TagListLoader />
      </Suspense>
    </div>
  )
}

async function TagListLoader(): Promise<React.JSX.Element> {
  const [tagsResult, categoriesResult] = await Promise.all([GetMyTags(), GetCategories()])
  if (!tagsResult.ok) {
    return (
      <p className="rounded-3xl bg-background px-6 py-10 text-sm text-destructive">
        {messageFromApiResult(tagsResult, "meTagsList")}
      </p>
    )
  }
  return (
    <TagList
      tags={tagsResult.data.tags}
      categories={categoriesResult.ok ? categoriesResult.data.categories : []}
    />
  )
}

function TagListSkeleton(): React.JSX.Element {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TagCardSkeleton />
      <TagCardSkeleton />
      <TagCardSkeleton />
      <TagCardSkeleton />
      <TagCardSkeleton />
      <TagCardSkeleton />
      <TagCardSkeleton />
      <TagCardSkeleton />
    </div>
  )
}
