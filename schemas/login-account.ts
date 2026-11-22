import { z } from "zod"

export const loginAccountSchema = z.object({
  email: z
    .string("Informe seu e-mail.")
    .trim()
    .toLowerCase()
    .max(254, "O e-mail pode ter no máximo 254 caracteres.")
    .email("Informe um e-mail válido."),
  password: z.string("Informe sua senha.").min(1, "Informe sua senha."),
})

export type LoginAccountForm = z.infer<typeof loginAccountSchema>
