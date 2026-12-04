import { z } from "zod"
import type {
  CategoryField,
  FieldGroup,
  JsonValue,
  ProfileData,
} from "@/types/tags"

export const fieldGroupLabel: Record<FieldGroup, string> = {
  identity: "Identidade",
  extra: "Informações Adicionais",
  health: "Saúde",
  contacts: "Contatos",
  instructions: "Instruções",
}

const HIDDEN_FIELD_KEYS = new Set([
  "identity.photo_url",
  "identity.language",
  "identity.age_range",
])

const PACEMAKER_OPTION = {
  value: "has_pacemaker",
  label: "Tem marca-passo",
} as const

const BR_DATE_RE = /^(\d{2})\/(\d{2})\/(\d{4})$/

/** Hotfix: adjust API schema before render/validate until backend catches up. */
export function normalizeCategoryFields(fields: CategoryField[]): CategoryField[] {
  return fields
    .filter((field) => field.type !== "image" && !HIDDEN_FIELD_KEYS.has(field.key))
    .map((field) => {
      let next: CategoryField = field

      if (field.key === "health.allergies") {
        next = { ...next, required: false }
      }

      if (field.key === "health.critical_alerts" && field.type === "enum_multi") {
        const options = field.options ?? []
        const hasPacemaker = options.some((option) => option.value === PACEMAKER_OPTION.value)
        next = {
          ...next,
          options: hasPacemaker ? options : [...options, { ...PACEMAKER_OPTION }],
        }
      }

      return next
    })
}

export function formatIsoDateToBr(value: string): string {
  const trimmed = value.trim()
  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!isoMatch) {
    return trimmed
  }
  return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`
}

export function parseBrDateToIso(value: string): string | null {
  const match = value.trim().match(BR_DATE_RE)
  if (!match) {
    return null
  }
  const day = Number(match[1])
  const month = Number(match[2])
  const year = Number(match[3])
  const date = new Date(Date.UTC(year, month - 1, day))
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null
  }
  return `${String(year).padStart(4, "0")}-${match[2]}-${match[1]}`
}

export function maskBrDateInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8)
  if (digits.length <= 2) {
    return digits
  }
  if (digits.length <= 4) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`
  }
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`
}

function isValidBrDateString(value: string): boolean {
  return parseBrDateToIso(value) !== null
}

export const fieldGroupOrder: FieldGroup[] = [
  "identity",
  "extra",
  "health",
  "contacts",
  "instructions",
]

const contactSchema = z.object({
  name: z.string().trim().min(1, "Informe o nome."),
  phone: z.string().trim().min(1, "Informe o telefone."),
})

const medicationSchema = z.object({
  name: z.string().trim().min(1, "Informe o medicamento."),
  dose: z.string().trim(),
})

type ShapeTree = { [key: string]: ShapeTree | z.ZodType }

function isZodType(value: ShapeTree | z.ZodType): value is z.ZodType {
  return typeof value === "object" && value !== null && "safeParse" in value
}

function insertShape(tree: ShapeTree, path: string, schema: z.ZodType): void {
  const parts = path.split(".")
  let current: ShapeTree = tree
  for (let index = 0; index < parts.length - 1; index += 1) {
    const part = parts[index]
    const existing = current[part]
    if (!existing || isZodType(existing)) {
      current[part] = {}
    }
    current = current[part] as ShapeTree
  }
  current[parts[parts.length - 1]] = schema
}

function shapeTreeToZod(tree: ShapeTree): z.ZodType {
  const shape: Record<string, z.ZodType> = {}
  for (const [key, value] of Object.entries(tree)) {
    shape[key] = isZodType(value) ? value : shapeTreeToZod(value)
  }
  return z.object(shape)
}

function optionalString(schema: z.ZodString, required: boolean): z.ZodType {
  if (required) {
    return schema.min(1, "Campo obrigatório.")
  }
  return z.union([schema, z.literal("")])
}

function fieldValueSchema(field: CategoryField): z.ZodType {
  switch (field.type) {
    case "text":
    case "textarea": {
      let schema = z.string()
      if (field.maxLength) {
        schema = schema.max(field.maxLength, `No máximo ${field.maxLength} caracteres.`)
      }
      return optionalString(schema, field.required)
    }
    case "image": {
      const schema = z.string().trim()
      if (field.required) {
        return schema.min(1, "Informe a URL da imagem.").url("Informe uma URL válida.")
      }
      return z.union([z.literal(""), schema.url("Informe uma URL válida.")])
    }
    case "date": {
      if (field.required) {
        return z
          .string()
          .trim()
          .min(1, "Campo obrigatório.")
          .refine(isValidBrDateString, "Informe a data no formato DD/MM/AAAA.")
      }
      return z
        .string()
        .trim()
        .refine(
          (value) => value === "" || isValidBrDateString(value),
          "Informe a data no formato DD/MM/AAAA.",
        )
    }
    case "bool": {
      return z.boolean()
    }
    case "enum": {
      const values = (field.options ?? []).map((option) => option.value)
      if (values.length === 0) {
        return optionalString(z.string(), field.required)
      }
      const enumSchema = z.enum(values as [string, ...string[]])
      if (field.required) {
        return enumSchema
      }
      return z.union([enumSchema, z.literal("")])
    }
    case "enum_multi": {
      const values = (field.options ?? []).map((option) => option.value)
      const item =
        values.length > 0 ? z.enum(values as [string, ...string[]]) : z.string()
      const list = z.array(item)
      if (field.required) {
        return list.min(1, "Selecione ao menos uma opção.")
      }
      return list
    }
    case "text_list": {
      const list = z.array(z.string().trim())
      if (field.required) {
        return list
          .min(1, "Adicione ao menos um item.")
          .refine((items) => items.some((item) => item.length > 0), "Adicione ao menos um item.")
      }
      return list
    }
    case "contacts": {
      const minItems = field.minItems ?? (field.required ? 1 : 0)
      let list = z.array(contactSchema)
      if (minItems > 0) {
        list = list.min(minItems, `Informe ao menos ${minItems} contato(s).`)
      }
      return list
    }
    case "medications": {
      const list = z.array(medicationSchema)
      if (field.required) {
        return list.min(1, "Adicione ao menos um medicamento.")
      }
      return list
    }
    default: {
      return optionalString(z.string(), field.required)
    }
  }
}

export function buildProfileFieldsSchema(fields: CategoryField[]): z.ZodType {
  const tree: ShapeTree = {}
  for (const field of fields) {
    insertShape(tree, field.key, fieldValueSchema(field))
  }
  return shapeTreeToZod(tree)
}

export function buildActivateFormSchema(fields: CategoryField[]) {
  return z.object({
    category_slug: z.string().trim().min(1, "Escolha a categoria."),
    profile: fields.length > 0 ? buildProfileFieldsSchema(fields) : z.object({}),
  })
}

export type ActivateFormValues = z.infer<ReturnType<typeof buildActivateFormSchema>>

export function defaultValueForField(field: CategoryField): unknown {
  switch (field.type) {
    case "bool":
      return false
    case "enum_multi":
    case "text_list":
      return []
    case "contacts": {
      const minItems = field.minItems ?? (field.required ? 1 : 0)
      if (minItems <= 0) {
        return []
      }
      return Array.from({ length: minItems }, () => ({ name: "", phone: "" }))
    }
    case "medications":
      return field.required ? [{ name: "", dose: "" }] : []
    default:
      return ""
  }
}

export function setNestedValue(target: Record<string, unknown>, path: string, value: unknown): void {
  const parts = path.split(".")
  let current = target
  for (let index = 0; index < parts.length - 1; index += 1) {
    const part = parts[index]
    const existing = current[part]
    if (existing === undefined || existing === null || typeof existing !== "object" || Array.isArray(existing)) {
      current[part] = {}
    }
    current = current[part] as Record<string, unknown>
  }
  current[parts[parts.length - 1]] = value
}

export function getNestedValue(source: unknown, path: string): unknown {
  const parts = path.split(".")
  let current: unknown = source
  for (const part of parts) {
    if (current === null || current === undefined || typeof current !== "object") {
      return undefined
    }
    current = (current as Record<string, unknown>)[part]
  }
  return current
}

export function buildProfileDefaults(fields: CategoryField[]): Record<string, unknown> {
  const profile: Record<string, unknown> = {}
  for (const field of fields) {
    setNestedValue(profile, field.key, defaultValueForField(field))
  }
  return profile
}

export function buildActivateDefaults(
  fields: CategoryField[],
  categorySlug = "",
): ActivateFormValues {
  return {
    category_slug: categorySlug,
    profile: buildProfileDefaults(fields),
  } as ActivateFormValues
}

function isEmptyValue(value: unknown): boolean {
  if (value === null || value === undefined) {
    return true
  }
  if (typeof value === "string") {
    return value.trim() === ""
  }
  if (Array.isArray(value)) {
    return value.length === 0
  }
  return false
}

function cleanJsonValue(value: unknown): JsonValue | undefined {
  if (typeof value === "string") {
    const trimmed = value.trim()
    return trimmed === "" ? undefined : trimmed
  }
  if (typeof value === "number" || typeof value === "boolean" || value === null) {
    return value
  }
  if (Array.isArray(value)) {
    const items = value
      .map((item) => cleanJsonValue(item))
      .filter((item): item is JsonValue => item !== undefined)
    return items.length > 0 ? items : undefined
  }
  if (typeof value === "object") {
    const result: { [key: string]: JsonValue } = {}
    for (const [key, child] of Object.entries(value)) {
      const cleaned = cleanJsonValue(child)
      if (cleaned !== undefined) {
        result[key] = cleaned
      }
    }
    return Object.keys(result).length > 0 ? result : undefined
  }
  return undefined
}

export function profileDataFromValues(
  profile: Record<string, unknown>,
  fields: CategoryField[],
): ProfileData {
  const result: ProfileData = {}
  for (const field of fields) {
    const value = getNestedValue(profile, field.key)
    if (field.type === "bool") {
      setNestedValue(result, field.key, Boolean(value))
      continue
    }
    if (isEmptyValue(value) && !field.required) {
      continue
    }
    if (field.type === "date" && typeof value === "string") {
      const trimmed = value.trim()
      if (!trimmed) {
        continue
      }
      const iso =
        parseBrDateToIso(trimmed) ??
        (/^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : null)
      if (!iso) {
        continue
      }
      setNestedValue(result, field.key, iso)
      continue
    }
    if (field.type === "text_list" && Array.isArray(value)) {
      const items = value.map((item) => String(item).trim()).filter(Boolean)
      if (items.length === 0) {
        continue
      }
      setNestedValue(result, field.key, items)
      continue
    }
    if (field.type === "medications" && Array.isArray(value)) {
      const items = value
        .map((item) => {
          if (!item || typeof item !== "object") {
            return null
          }
          const row = item as { name?: unknown; dose?: unknown }
          const name = String(row.name ?? "").trim()
          if (!name) {
            return null
          }
          const dose = String(row.dose ?? "").trim()
          return dose ? { name, dose } : { name }
        })
        .filter((item): item is { name: string; dose?: string } => item !== null)
      if (items.length === 0) {
        continue
      }
      setNestedValue(result, field.key, items)
      continue
    }
    if (field.type === "contacts" && Array.isArray(value)) {
      const items = value
        .map((item) => {
          if (!item || typeof item !== "object") {
            return null
          }
          const row = item as { name?: unknown; phone?: unknown }
          const name = String(row.name ?? "").trim()
          const phone = String(row.phone ?? "").trim()
          if (!name || !phone) {
            return null
          }
          return { name, phone }
        })
        .filter((item): item is { name: string; phone: string } => item !== null)
      if (items.length === 0) {
        continue
      }
      setNestedValue(result, field.key, items)
      continue
    }
    const cleaned = cleanJsonValue(value)
    if (cleaned === undefined) {
      continue
    }
    setNestedValue(result, field.key, cleaned)
  }
  return result
}

export function groupFields(fields: CategoryField[]): Array<{ group: FieldGroup; fields: CategoryField[] }> {
  const buckets = new Map<FieldGroup, CategoryField[]>()
  for (const field of fields) {
    const list = buckets.get(field.group) ?? []
    list.push(field)
    buckets.set(field.group, list)
  }
  return fieldGroupOrder
    .filter((group) => buckets.has(group))
    .map((group) => ({ group, fields: buckets.get(group) ?? [] }))
}
