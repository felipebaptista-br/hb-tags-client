import React, { Suspense } from "react"
import Link from "next/link"
import Image from "next/image"
import { redirect } from "next/navigation"
import PublicTagProfile from "@/components/tags/public-tag-profile"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { messageFromApiResult } from "@/lib/api-error-messages"
import { getCategoryLabel } from "@/lib/category-labels"
import { buildProfileDisplay } from "@/lib/profile-display"
import HBLogo from "@/public/assets/hb-tags-logo-branco.svg"
import GetCategories from "@/services/tags/GET-categories"
import GetPublicTag from "@/services/tags/GET-public-tag"
import GetTagResolveById from "@/services/tags/GET-tag-resolve"

interface InformationsPageProps {
  params: Promise<{ id: string }>
}

export default function InformationsPage({ params }: InformationsPageProps): React.JSX.Element {
  return (
    <Suspense fallback={<InformationsSkeleton />}>
      <PublicTag params={params} />
    </Suspense>
  )
}

async function PublicTag({ params }: InformationsPageProps): Promise<React.JSX.Element> {
  const { id } = await params
  const [tagResult, categoriesResult] = await Promise.all([GetPublicTag(id), GetCategories()])

  if (!tagResult.ok) {
    const resolved = await GetTagResolveById(id)
    if (resolved.ok) {
      switch (resolved.data.action) {
        case "suspended":
          redirect(`/${id}/suspended`)
        case "lost":
          redirect(`/${id}/lost`)
        case "not_found":
          redirect(`/${id}/not-found`)
        case "activate":
          redirect(`/${id}/activate`)
        case "informations":
          break
      }
    }

    const failure = resolved.ok ? tagResult : resolved
    return (
      <BrandStatusScreen
        title="Não foi possível carregar"
        description={messageFromApiResult(failure, resolved.ok ? "publicTag" : "tagResolve")}
        retryHref={`/${id}`}
      />
    )
  }

  const category =
    categoriesResult.ok
      ? categoriesResult.data.categories.find((item) => item.slug === tagResult.data.category.slug)
      : undefined
  const fields = category?.fields_schema?.fields ?? []
  const display = buildProfileDisplay(tagResult.data.profile, fields)
  const categoryName = getCategoryLabel(
    tagResult.data.category.slug,
    tagResult.data.category.name,
  )

  return (
    <PublicTagProfile
      display={display}
      categoryName={categoryName}
      tagId={tagResult.data.id}
    />
  )
}

function BrandStatusScreen({
  title,
  description,
  retryHref,
}: {
  title: string
  description: string
  retryHref: string
}): React.JSX.Element {
  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center gap-5 bg-brand px-6 text-brand-foreground">
      <Image src={HBLogo} alt="HB Tags" width={70} height={70} />
      <h1 className="text-base font-bold">{title}</h1>
      <p className="w-full max-w-md text-center text-sm">{description}</p>
      <Button nativeButton={false} variant="secondary" render={<Link href={retryHref} />}>
        Tentar novamente
      </Button>
    </div>
  )
}

function InformationsSkeleton(): React.JSX.Element {
  return (
    <div className="min-h-svh bg-cream">
      <div className="bg-brand px-6 pt-5 pb-6">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-lg bg-white/20" />
            <Skeleton className="h-4 w-40 bg-white/20" />
          </div>
          <div className="flex flex-col gap-2.5">
            <Skeleton className="h-6 w-20 rounded-full bg-white/20" />
            <Skeleton className="h-9 w-56 bg-white/20" />
          </div>
        </div>
      </div>
      <Skeleton className="aspect-[4/3] max-h-[50vh] w-full rounded-none" />
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4 px-6 py-6 pb-28">
        <Skeleton className="h-28 w-full rounded-2xl" />
        <Skeleton className="h-28 w-full rounded-2xl" />
      </div>
    </div>
  )
}
