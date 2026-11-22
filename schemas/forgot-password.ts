import { z } from "zod"

export const forgotPasswordSchema = z.object({
  email: z
    .string("Informe seu e-mail.")
    .trim()
    .toLowerCase()
    .max(254, "O e-mail pode ter no máximo 254 caracteres.")
    .email("Informe um e-mail válido."),
})

export type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>
