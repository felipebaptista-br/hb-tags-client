import { z } from "zod"

export const resetPasswordSchema = z.object({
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
  new_password: z
    .string("Informe uma senha.")
    .min(8, "A senha precisa ter pelo menos 8 caracteres.")
    .max(72, "A senha pode ter no máximo 72 caracteres.")
    .regex(/^\S+$/, "A senha não pode ter espaços.")
    .regex(/[a-z]/, "Inclua pelo menos uma letra minúscula.")
    .regex(/[A-Z]/, "Inclua pelo menos uma letra maiúscula.")
    .regex(/\d/, "Inclua pelo menos um número.")
    .regex(/[^A-Za-z0-9]/, "Inclua pelo menos um símbolo."),
})

export type ResetPasswordForm = z.infer<typeof resetPasswordSchema>
