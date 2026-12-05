export const knownCategorySlugs = [
  "adult",
  "elderly",
  "athlete",
  "child",
  "neurodivergent",
  "pet",
] as const

export type TagStatus = "GENERATED" | "ACTIVATED" | "LOST" | "SUSPENDED"

export type TagAction = "activate" | "informations" | "lost" | "suspended" | "not_found"

export type FieldVisibility = "public" | "restricted" | "private"

export type FieldGroup = "identity" | "extra" | "health" | "contacts" | "instructions"

export type FieldType =
  | "text"
  | "image"
  | "enum"
  | "bool"
  | "date"
  | "text_list"
  | "enum_multi"
  | "medications"
  | "contacts"
  | "textarea"

export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue }

export type ProfileData = { [key: string]: JsonValue }

export interface TagResolve {
  action: TagAction
}

export interface CategoryBrief {
  slug: string
  name: string
}

export interface FieldOption {
  value: string
  label: string
}

export interface CategoryField {
  key: string
  label: string
  type: FieldType
  required: boolean
  group: FieldGroup
  visibility: FieldVisibility
  maxLength?: number
  options?: FieldOption[]
  hint?: string
  minItems?: number
}

export interface FieldsSchema {
  version: number
  fields: CategoryField[]
}

export interface Category {
  id: string
  slug: string
  name: string
  fields_schema: FieldsSchema | null
}

export interface CategoryList {
  categories: Category[]
}

export interface OwnerTag {
  id: string
  status: TagStatus
  batch: string | null
  url: string
  category?: CategoryBrief
  profile?: ProfileData
  activated_at?: string
}

export interface OwnerTagList {
  tags: OwnerTag[]
}

export interface PublicTag {
  id: string
  category: CategoryBrief
  profile: ProfileData
}

export interface ActivateTagRequest {
  category_slug: string
  profile_data: ProfileData
}

export type PatchOwnerTagRequest =
  | { category_slug: string; profile_data?: ProfileData }
  | { category_slug?: string; profile_data: ProfileData }

export interface ActivatedTag {
  id: string
  status: "ACTIVATED"
}

export interface SuspendedTag {
  id: string
  status: "SUSPENDED"
}
