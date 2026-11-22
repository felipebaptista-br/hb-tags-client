import React, { Suspense } from "react"
import { redirect } from "next/navigation"
import AppSidebar from "@/components/layout/app-sidebar"
import TagCardSkeleton from "@/components/tags/tag-card-skeleton"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { readValidSession } from "@/lib/session"

interface PrivateLayoutProps {
  children: React.ReactNode
}

export default function PrivateLayout({ children }: PrivateLayoutProps): React.JSX.Element {
  return (
    <Suspense fallback={<PrivateShellSkeleton />}>
      <PrivateSession>{children}</PrivateSession>
    </Suspense>
  )
}

async function PrivateSession({ children }: PrivateLayoutProps): Promise<React.JSX.Element> {
  const session = await readValidSession()
  if (!session) {
    redirect("/auth/login-account")
  }

  return (
    <SidebarProvider className="bg-cream">
      <AppSidebar />
      <SidebarInset className="bg-cream">
        <header className="sticky top-0 z-20 flex items-center gap-2 bg-cream/95 px-4 py-3 backdrop-blur-sm">
          <SidebarTrigger className="text-foreground" />
        </header>
        <div className="flex-1">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}

function PrivateShellSkeleton(): React.JSX.Element {
  return (
    <div className="flex min-h-svh bg-cream">
      <aside className="hidden w-64 flex-col gap-6 bg-brand px-4 py-5 md:flex">
        <Skeleton className="h-10 w-24 bg-white/15" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-8 rounded-md bg-white/15" />
          <Skeleton className="h-8 rounded-md bg-white/10" />
        </div>
      </aside>
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-6">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-9 w-48" />
        <Skeleton className="h-4 w-full max-w-sm" />
        <div className="grid gap-4 sm:grid-cols-2">
          <TagCardSkeleton />
          <TagCardSkeleton />
        </div>
      </div>
    </div>
  )
}
