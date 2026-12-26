export interface FreightQuoteRequest {
  cep_destino: string
}

export interface FreightQuoteOption {
  operador: string
  modalidade: string
  nome: string
  prazo_dias: number
  valor: number
}

export interface FreightQuote {
  cep_origem: string
  cep_destino: string
  opcoes: FreightQuoteOption[]
}
