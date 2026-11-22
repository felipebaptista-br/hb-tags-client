import React from "react"
import { Skeleton } from "@/components/ui/skeleton"

export default function TagCardSkeleton(): React.JSX.Element {
  return (
    <div className="flex h-full flex-col gap-4 rounded-3xl bg-background p-5">
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-6 w-32" />
      <Skeleton className="mt-auto h-10 w-full rounded-full" />
    </div>
  )
}
