"use client"

import React, { useMemo } from "react"
import Image from "next/image"
import { PhoneIcon } from "lucide-react"
import ProfileSections from "@/components/tags/profile-sections"
import {
  getPrimaryContact,
  orderSectionsForPublic,
  type ProfileDisplay,
} from "@/lib/profile-display"
import HBLogo from "@/public/assets/hb-tags-logo-branco.svg"
import { cn } from "cn"

export default function PublicTagProfile({
  display,
  categoryName,
  tagId,
}: {
  display: ProfileDisplay
  categoryName: string
  tagId: string
}): React.JSX.Element {
  const title = display.displayName ?? `Pulseira ${tagId}`
  const primaryContact = useMemo(() => getPrimaryContact(display), [display])
  const orderedDisplay = useMemo(
    () => ({
      ...display,
      sections: orderSectionsForPublic(display.sections),
    }),
    [display],
  )

  return (
    <div className="min-h-svh bg-cream text-foreground">
      <header className="bg-brand px-6 pt-5 pb-6 text-brand-foreground">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
          <div className="flex items-center gap-3">
            <Image src={HBLogo} alt="HB Tags" width={40} height={40} className="h-9 w-auto" />
            <p className="text-sm text-brand-foreground/80">Cuidado sempre por perto</p>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="w-fit rounded-full border border-brand-foreground/25 px-3 py-1 text-xs text-brand-foreground/90">
              {categoryName}
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-brand-foreground">{title}</h1>
          </div>
        </div>
      </header>

      {display.photoUrl ? (
        <div className="w-full sm:mx-auto sm:max-w-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={display.photoUrl}
            alt={title}
            className="aspect-[4/3] max-h-[50vh] w-full object-cover sm:rounded-2xl"
          />
        </div>
      ) : null}

      <main
        className={cn(
          "mx-auto flex w-full max-w-lg flex-col gap-5 px-6 py-6",
          primaryContact ? "pb-28" : "pb-10",
        )}
      >
        <ProfileSections display={orderedDisplay} variant="cards" />
        <p className="text-xs text-muted-foreground">Pulseira {tagId}</p>
      </main>

      {primaryContact ? (
        <div className="animate-in fade-in slide-in-from-bottom-2 fixed inset-x-0 bottom-0 z-40 border-t border-brand-foreground/10 bg-brand pb-[max(0.75rem,env(safe-area-inset-bottom))] duration-300">
          <div className="mx-auto max-w-lg px-6 pt-3">
            <a
              href={`tel:${primaryContact.phone}`}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-accent text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand-accent/90"
            >
              <PhoneIcon className="size-4" />
              Ligar {primaryContact.name}
            </a>
          </div>
        </div>
      ) : null}
    </div>
  )
}
