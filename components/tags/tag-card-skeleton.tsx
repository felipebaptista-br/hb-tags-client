import React from "react"
import { Skeleton } from "@/components/ui/skeleton"

export default function TagCardSkeleton(): React.JSX.Element {
  return (
    <div className="flex h-full flex-col gap-4 rounded-3xl bg-background p-5">
      <div className="flex items-center gap-4">
        <Skeleton className="size-16 shrink-0 rounded-2xl" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <Skeleton className="h-5 w-14 rounded-full" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
      <Skeleton className="mt-auto h-10 w-full rounded-xl" />
    </div>
  )
}
