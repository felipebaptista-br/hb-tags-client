import { fieldGroupLabel, fieldGroupOrder, getNestedValue } from "@/lib/profile-form"
import type {
  CategoryField,
  FieldGroup,
  JsonValue,
  ProfileData,
} from "@/types/tags"

export type ProfileDisplayKind = "text" | "image" | "list" | "contacts" | "medications"

export interface ProfileDisplayItem {
  key: string
  label: string
  kind: ProfileDisplayKind
  text?: string
  imageUrl?: string
  items?: string[]
  contacts?: Array<{ name: string; phone: string }>
  medications?: Array<{ name: string; dose?: string }>
}

export interface ProfileDisplaySection {
  group: FieldGroup
  title: string
  items: ProfileDisplayItem[]
}

export interface ProfileDisplay {
  displayName: string | null
  photoUrl: string | null
  sections: ProfileDisplaySection[]
}

export type ProfileContact = { name: string; phone: string }

/** Public emergency page order: call / act first, then context. */
export const publicFieldGroupOrder: FieldGroup[] = [
  "contacts",
  "instructions",
  "health",
  "identity",
  "extra",
]

export function getPrimaryContact(display: ProfileDisplay): ProfileContact | null {
  for (const section of display.sections) {
    for (const item of section.items) {
      if (item.kind !== "contacts" || !item.contacts) {
        continue
      }
      const match = item.contacts.find((contact) => contact.phone.trim().length > 0)
      if (match) {
        return match
      }
    }
  }
  return null
}

export function orderSectionsForPublic(
  sections: ProfileDisplaySection[],
): ProfileDisplaySection[] {
  const rank = new Map(publicFieldGroupOrder.map((group, index) => [group, index]))
  return [...sections].sort(
    (a, b) => (rank.get(a.group) ?? 99) - (rank.get(b.group) ?? 99),
  )
}

const calendarMonthsPt = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
] as const

function optionLabel(field: CategoryField, value: string): string {
  return field.options?.find((option) => option.value === value)?.label ?? value
}

function formatCalendarDate(value: string): string {
  const match = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) {
    return value
  }
  const month = calendarMonthsPt[Number(match[2]) - 1]
  if (!month) {
    return value
  }
  return `${match[3]} de ${month} de ${match[1]}`
}

function asRecord(value: JsonValue): { [key: string]: JsonValue } | null {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return null
  }
  return value
}

function formatScalar(field: CategoryField, value: JsonValue): string | null {
  if (value === null || value === undefined) {
    return null
  }
  if (typeof value === "boolean") {
    return value ? "Sim" : "Não"
  }
  if (typeof value === "number") {
    return String(value)
  }
  if (typeof value === "string") {
    const trimmed = value.trim()
    if (!trimmed) {
      return null
    }
    if (field.type === "enum") {
      return optionLabel(field, trimmed)
    }
    if (field.type === "date") {
      return formatCalendarDate(trimmed)
    }
    return trimmed
  }
  return null
}

function itemFromField(field: CategoryField, raw: unknown): ProfileDisplayItem | null {
  if (raw === undefined || raw === null) {
    return null
  }

  if (field.type === "image") {
    const url = typeof raw === "string" ? raw.trim() : ""
    if (!url) {
      return null
    }
    return { key: field.key, label: field.label, kind: "image", imageUrl: url }
  }

  if (field.type === "bool") {
    return {
      key: field.key,
      label: field.label,
      kind: "text",
      text: Boolean(raw) ? "Sim" : "Não",
    }
  }

  if (field.type === "enum_multi" && Array.isArray(raw)) {
    const items = raw
      .map((entry) => (typeof entry === "string" ? optionLabel(field, entry) : null))
      .filter((entry): entry is string => Boolean(entry))
    if (items.length === 0) {
      return null
    }
    return { key: field.key, label: field.label, kind: "list", items }
  }

  if (field.type === "text_list" && Array.isArray(raw)) {
    const items = raw
      .map((entry) => (typeof entry === "string" ? entry.trim() : String(entry)))
      .filter(Boolean)
    if (items.length === 0) {
      return null
    }
    return { key: field.key, label: field.label, kind: "list", items }
  }

  if (field.type === "contacts" && Array.isArray(raw)) {
    const contacts = raw
      .map((entry) => {
        const row = asRecord(entry as JsonValue)
        if (!row) {
          return null
        }
        const name = typeof row.name === "string" ? row.name.trim() : ""
        const phone = typeof row.phone === "string" ? row.phone.trim() : ""
        if (!name && !phone) {
          return null
        }
        return { name: name || "Contato", phone }
      })
      .filter((entry): entry is { name: string; phone: string } => entry !== null)
    if (contacts.length === 0) {
      return null
    }
    return { key: field.key, label: field.label, kind: "contacts", contacts }
  }

  if (field.type === "medications" && Array.isArray(raw)) {
    const medications = raw
      .map((entry) => {
        const row = asRecord(entry as JsonValue)
        if (!row) {
          return null
        }
        const name = typeof row.name === "string" ? row.name.trim() : ""
        if (!name) {
          return null
        }
        const dose = typeof row.dose === "string" ? row.dose.trim() : ""
        return dose ? { name, dose } : { name }
      })
      .filter((entry): entry is { name: string; dose?: string } => entry !== null)
    if (medications.length === 0) {
      return null
    }
    return { key: field.key, label: field.label, kind: "medications", medications }
  }

  const text = formatScalar(field, raw as JsonValue)
  if (!text) {
    return null
  }
  return { key: field.key, label: field.label, kind: "text", text }
}

export function buildProfileDisplay(
  profile: ProfileData | undefined,
  fields: CategoryField[] | undefined,
): ProfileDisplay {
  const safeProfile = profile ?? {}
  const safeFields = fields ?? []

  const fullNameRaw = getNestedValue(safeProfile, "identity.full_name")
  const nickNameRaw = getNestedValue(safeProfile, "identity.display_name")
  const fullName =
    typeof fullNameRaw === "string" && fullNameRaw.trim() ? fullNameRaw.trim() : null
  const nickName =
    typeof nickNameRaw === "string" && nickNameRaw.trim() ? nickNameRaw.trim() : null
  const displayName = fullName ?? nickName
  const titleFieldKey = fullName
    ? "identity.full_name"
    : nickName
      ? "identity.display_name"
      : null

  const photoRaw = getNestedValue(safeProfile, "identity.photo_url")
  const photoUrl =
    typeof photoRaw === "string" && photoRaw.trim() ? photoRaw.trim() : null

  const sections: ProfileDisplaySection[] = []
  for (const group of fieldGroupOrder) {
    const groupFields = safeFields.filter((field) => field.group === group)
    const items: ProfileDisplayItem[] = []
    for (const field of groupFields) {
      if (field.key === "identity.photo_url" || field.key === titleFieldKey) {
        continue
      }
      const item = itemFromField(field, getNestedValue(safeProfile, field.key))
      if (item) {
        items.push(item)
      }
    }
    if (items.length > 0) {
      sections.push({
        group,
        title: fieldGroupLabel[group],
        items,
      })
    }
  }

  if (safeFields.length === 0) {
    const fallbackItems: ProfileDisplayItem[] = []
    for (const [key, value] of Object.entries(safeProfile)) {
      collectFallback(fallbackItems, key, value, titleFieldKey)
    }
    if (fallbackItems.length > 0) {
      sections.push({
        group: "extra",
        title: "Informações",
        items: fallbackItems,
      })
    }
  }

  return { displayName, photoUrl, sections }
}

function collectFallback(
  items: ProfileDisplayItem[],
  key: string,
  value: JsonValue,
  titleFieldKey: string | null,
): void {
  if (key === "identity" || key === "visibility") {
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      for (const [childKey, child] of Object.entries(value)) {
        const nestedKey = `${key}.${childKey}`
        if (childKey === "photo_url" || nestedKey === titleFieldKey) {
          continue
        }
        collectFallback(items, nestedKey, child, titleFieldKey)
      }
    }
    return
  }
  if (key === titleFieldKey) {
    return
  }
  if (value === null || typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    items.push({
      key,
      label: key,
      kind: "text",
      text: typeof value === "boolean" ? (value ? "Sim" : "Não") : String(value),
    })
    return
  }
  if (Array.isArray(value)) {
    items.push({
      key,
      label: key,
      kind: "text",
      text: value
        .map((item) => (item !== null && typeof item === "object" ? JSON.stringify(item) : String(item)))
        .join(", "),
    })
    return
  }
  for (const [childKey, child] of Object.entries(value)) {
    collectFallback(items, `${key}.${childKey}`, child, titleFieldKey)
  }
}
