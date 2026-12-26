"use server"

import { freightQuoteSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { FreightQuote } from "@/types/freight"

export default async function PostFreteCotacoes(
  cepDestino: string,
): Promise<ApiResult<FreightQuote>> {
  return apiRequest("/api/frete/cotacoes", freightQuoteSchema, {
    method: "POST",
    body: { cep_destino: cepDestino },
  })
}
