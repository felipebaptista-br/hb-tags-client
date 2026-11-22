import React from "react"
import {
  HeartPulseIcon,
  InfoIcon,
  NotebookPenIcon,
  PhoneIcon,
  UserRoundIcon,
} from "lucide-react"
import type { ProfileDisplay, ProfileDisplayItem } from "@/lib/profile-display"
import type { FieldGroup } from "@/types/tags"
import { cn } from "cn"

const groupIcon: Record<FieldGroup, React.ReactNode> = {
  identity: <UserRoundIcon className="size-4" />,
  extra: <InfoIcon className="size-4" />,
  health: <HeartPulseIcon className="size-4" />,
  contacts: <PhoneIcon className="size-4" />,
  instructions: <NotebookPenIcon className="size-4" />,
}

export default function ProfileSections({
  display,
  variant = "plain",
}: {
  display: ProfileDisplay
  variant?: "plain" | "cards"
}): React.JSX.Element | null {
  if (display.sections.length === 0) {
    return null
  }

  return (
    <div className={cn("flex flex-col", variant === "cards" ? "gap-4" : "gap-8")}>
      {display.sections.map((section) =>
        variant === "cards" ? (
          <section
            key={section.group}
            className="rounded-2xl bg-background p-4 ring-1 ring-foreground/5"
          >
            <div className="mb-4 flex items-center gap-2 text-brand">
              <span className="flex size-8 items-center justify-center rounded-xl bg-brand/10">
                {groupIcon[section.group]}
              </span>
              <h2 className="text-base font-semibold tracking-tight text-foreground">
                {section.title}
              </h2>
            </div>
            <dl className="flex flex-col gap-4">
              {section.items.map((item) => (
                <ProfileItem key={item.key} item={item} variant={variant} />
              ))}
            </dl>
          </section>
        ) : (
          <section key={section.group} className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold tracking-tight">{section.title}</h2>
            <dl className="flex flex-col gap-4">
              {section.items.map((item) => (
                <ProfileItem key={item.key} item={item} variant={variant} />
              ))}
            </dl>
          </section>
        ),
      )}
    </div>
  )
}

function ProfileItem({
  item,
  variant,
}: {
  item: ProfileDisplayItem
  variant: "plain" | "cards"
}): React.JSX.Element {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="text-sm text-muted-foreground">{item.label}</dt>
      <dd className="text-base text-foreground">
        {item.kind === "text" ? <span className="break-words">{item.text}</span> : null}
        {item.kind === "image" && item.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.imageUrl}
            alt={item.label}
            className="mt-1 max-h-56 w-full rounded-2xl object-cover"
          />
        ) : null}
        {item.kind === "list" ? (
          <ul className="flex flex-col gap-1">
            {(item.items ?? []).map((entry) => (
              <li key={`${item.key}-${entry}`}>{entry}</li>
            ))}
          </ul>
        ) : null}
        {item.kind === "contacts" ? (
          <ul className={cn("flex flex-col", variant === "cards" ? "gap-2" : "gap-3")}>
            {(item.contacts ?? []).map((contact) =>
              variant === "cards" && contact.phone ? (
                <li key={`${contact.name}-${contact.phone}`}>
                  <a
                    href={`tel:${contact.phone}`}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-accent px-4 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-accent/90"
                  >
                    <PhoneIcon className="size-4" />
                    <span className="truncate">{contact.name}</span>
                  </a>
                </li>
              ) : (
                <li
                  key={`${contact.name}-${contact.phone}`}
                  className={cn(
                    "flex flex-col gap-0.5",
                    variant === "cards" && "rounded-xl bg-cream/80 px-3 py-2",
                  )}
                >
                  <span className="font-medium">{contact.name}</span>
                  {contact.phone ? (
                    <a
                      href={`tel:${contact.phone}`}
                      className="inline-flex items-center gap-1.5 text-primary underline-offset-2 hover:underline"
                    >
                      <PhoneIcon className="size-3.5" />
                      {contact.phone}
                    </a>
                  ) : null}
                </li>
              ),
            )}
          </ul>
        ) : null}
        {item.kind === "medications" ? (
          <ul className="flex flex-col gap-2">
            {(item.medications ?? []).map((medication) => (
              <li key={`${medication.name}-${medication.dose ?? ""}`}>
                <span className="font-medium">{medication.name}</span>
                {medication.dose ? (
                  <span className="text-muted-foreground"> · {medication.dose}</span>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </dd>
    </div>
  )
}
