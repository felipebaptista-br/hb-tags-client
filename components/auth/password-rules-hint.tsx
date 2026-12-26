import React from "react"
import { CheckIcon, CircleIcon } from "lucide-react"
import { cn } from "cn"

const RULES: { label: string; test: (value: string) => boolean }[] = [
  { label: "Mínimo de 8 caracteres", test: (value) => value.length >= 8 },
  { label: "Pelo menos 1 letra maiúscula", test: (value) => /[A-Z]/.test(value) },
  { label: "Pelo menos 1 letra minúscula", test: (value) => /[a-z]/.test(value) },
  { label: "Pelo menos 1 número", test: (value) => /\d/.test(value) },
  { label: "Pelo menos 1 caractere especial", test: (value) => /[^A-Za-z0-9]/.test(value) },
  { label: "Sem espaços", test: (value) => value.length > 0 && /^\S+$/.test(value) },
]

export default function PasswordRulesHint({ value }: { value: string }): React.JSX.Element {
  return (
    <ul className="flex flex-col gap-1.5 text-sm">
      {RULES.map((rule) => {
        const met = rule.test(value)
        return (
          <li
            key={rule.label}
            className={cn(
              "inline-flex items-center gap-2",
              met ? "text-brand" : "text-muted-foreground",
            )}
          >
            {met ? (
              <CheckIcon className="size-4 shrink-0" aria-hidden />
            ) : (
              <CircleIcon className="size-3.5 shrink-0" aria-hidden />
            )}
            <span>{rule.label}</span>
          </li>
        )
      })}
    </ul>
  )
}
