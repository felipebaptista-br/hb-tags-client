import type { TagStatus } from "@/types/tags"

export interface AdminTagBatchRequest {
  quantity?: number
  batch?: string
}

export interface AdminTagQuery {
  limit?: number
  offset?: number
  batch?: string
}

export interface CreatedTag {
  id: string
  status: TagStatus
  url: string
  access_code?: string
}

export interface TagBatch {
  count: number
  batch: string | null
  tags: CreatedTag[]
}

export interface ListedTag {
  id: string
  status: TagStatus
  batch: string | null
  url: string
}

export interface TagList {
  tags: ListedTag[]
  limit: number
  offset: number
}
