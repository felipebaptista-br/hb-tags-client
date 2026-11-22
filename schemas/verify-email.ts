import { z } from "zod"

export const verifyEmailSchema = z.object({
  email: z
    .string("Informe seu e-mail.")
    .trim()
    .toLowerCase()
    .max(254, "O e-mail pode ter no máximo 254 caracteres.")
    .email("Informe um e-mail válido."),
  code: z
    .string("Informe o código de 6 dígitos.")
    .trim()
    .regex(/^\d{6}$/, "Informe o código de 6 dígitos."),
})

export type VerifyEmailForm = z.infer<typeof verifyEmailSchema>
