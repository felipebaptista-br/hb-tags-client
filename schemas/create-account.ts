import { z } from "zod"

const namePattern = /^\p{L}+(?:[ '\-]\p{L}+)*$/u

export const createAccountSchema = z.object({
  name: z
    .string("Informe seu nome.")
    .trim()
    .min(2, "O nome precisa ter pelo menos 2 letras.")
    .max(80, "O nome pode ter no máximo 80 caracteres.")
    .regex(namePattern, "Use apenas letras, espaços, hífen ou apóstrofo."),
  email: z
    .string("Informe seu e-mail.")
    .trim()
    .toLowerCase()
    .max(254, "O e-mail pode ter no máximo 254 caracteres.")
    .email("Informe um e-mail válido."),
  password: z
    .string("Informe uma senha.")
    .min(8, "A senha precisa ter pelo menos 8 caracteres.")
    .max(72, "A senha pode ter no máximo 72 caracteres.")
    .regex(/^\S+$/, "A senha não pode ter espaços.")
    .regex(/[a-z]/, "Inclua pelo menos uma letra minúscula.")
    .regex(/[A-Z]/, "Inclua pelo menos uma letra maiúscula.")
    .regex(/\d/, "Inclua pelo menos um número.")
    .regex(/[^A-Za-z0-9]/, "Inclua pelo menos um símbolo."),
  consent: z
    .boolean("É preciso aceitar para criar a conta.")
    .refine((value) => value, "É preciso aceitar para criar a conta."),
})

export type CreateAccount = z.infer<typeof createAccountSchema>

export type CreateAccountField = keyof CreateAccount

export function createAccountFieldErrors(
  error: z.ZodError
): Partial<Record<CreateAccountField, string>> {
  const errors: Partial<Record<CreateAccountField, string>> = {}

  for (const issue of error.issues) {
    const field = issue.path[0]
    if (typeof field !== "string" || field in errors) {
      continue
    }
    errors[field as CreateAccountField] = issue.message
  }

  return errors
}
