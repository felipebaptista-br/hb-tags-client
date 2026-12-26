import { z } from "zod"

import type { AuthToken, RegisteredAccount } from "@/types/auth"
import type { HealthStatus } from "@/types/api"
import type { TagBatch, TagList } from "@/types/admin"
import type { FreightQuote } from "@/types/freight"
import type {
  Category,
  CategoryField,
  CategoryList,
  FieldsSchema,
  JsonValue,
  OwnerTag,
  OwnerTagList,
  ProfileData,
  PublicTag,
  ActivatedTag,
  SuspendedTag,
  TagResolve,
} from "@/types/tags"

export const jsonValueSchema: z.ZodType<JsonValue> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(jsonValueSchema),
    z.record(z.string(), jsonValueSchema),
  ]),
)

export const profileSchema: z.ZodType<ProfileData> = z.record(z.string(), jsonValueSchema)

const categoryBriefSchema = z.object({
  slug: z.string(),
  name: z.string(),
})

const fieldOptionSchema = z.object({
  value: z.string(),
  label: z.string(),
})

const categoryFieldSchema: z.ZodType<CategoryField> = z.object({
  key: z.string(),
  label: z.string(),
  type: z.enum([
    "text",
    "image",
    "enum",
    "bool",
    "date",
    "text_list",
    "enum_multi",
    "medications",
    "contacts",
    "textarea",
  ]),
  required: z.boolean(),
  group: z.enum(["identity", "extra", "health", "contacts", "instructions"]),
  visibility: z.enum(["public", "restricted", "private"]),
  maxLength: z.number().optional(),
  options: z.array(fieldOptionSchema).optional(),
  hint: z.string().optional(),
  minItems: z.number().optional(),
})

const fieldsSchema: z.ZodType<FieldsSchema> = z.object({
  version: z.number(),
  fields: z.array(categoryFieldSchema),
})

const categorySchema: z.ZodType<Category> = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  fields_schema: fieldsSchema.nullable(),
})

const tagStatusSchema = z.enum(["GENERATED", "ACTIVATED", "LOST", "SUSPENDED"])

const ownerTagSchema: z.ZodType<OwnerTag> = z.object({
  id: z.string(),
  status: tagStatusSchema,
  batch: z.string().nullable(),
  url: z.string(),
  category: categoryBriefSchema.optional(),
  profile: profileSchema.optional(),
  activated_at: z.string().optional(),
})

export const emptyResponseSchema = z.null()

export const registeredAccountSchema: z.ZodType<RegisteredAccount> = z.object({
  id: z.string(),
  email: z.string(),
})

export const authTokenSchema: z.ZodType<AuthToken> = z.object({
  token: z.string(),
})

export const healthStatusSchema: z.ZodType<HealthStatus> = z.object({
  status: z.literal("ok"),
})

export const tagResolveSchema: z.ZodType<TagResolve> = z.object({
  action: z.enum(["activate", "informations", "lost", "suspended", "not_found"]),
})

export const publicTagSchema: z.ZodType<PublicTag> = z.object({
  id: z.string(),
  category: categoryBriefSchema,
  profile: profileSchema,
})

export const categoryListSchema: z.ZodType<CategoryList> = z.object({
  categories: z.array(categorySchema),
})

const freightQuoteOptionSchema = z.object({
  operador: z.string(),
  modalidade: z.string(),
  nome: z.string(),
  prazo_dias: z.number(),
  valor: z.number(),
})

export const freightQuoteSchema: z.ZodType<FreightQuote> = z.object({
  cep_origem: z.string(),
  cep_destino: z.string(),
  opcoes: z.array(freightQuoteOptionSchema),
})

export const ownerTagListSchema: z.ZodType<OwnerTagList> = z.object({
  tags: z.array(ownerTagSchema),
})

export const activatedTagSchema: z.ZodType<ActivatedTag> = z.object({
  id: z.string(),
  status: z.literal("ACTIVATED"),
})

export const suspendedTagSchema: z.ZodType<SuspendedTag> = z.object({
  id: z.string(),
  status: z.literal("SUSPENDED"),
})

const createdTagSchema = z.object({
  id: z.string(),
  status: tagStatusSchema,
  url: z.string(),
  access_code: z.string().optional(),
})

export const tagBatchSchema: z.ZodType<TagBatch> = z.object({
  count: z.number(),
  batch: z.string().nullable(),
  tags: z.array(createdTagSchema),
})

export const tagListSchema: z.ZodType<TagList> = z.object({
  tags: z.array(
    z.object({
      id: z.string(),
      status: tagStatusSchema,
      batch: z.string().nullable(),
      url: z.string(),
    }),
  ),
  limit: z.number(),
  offset: z.number(),
})

export { ownerTagSchema }
