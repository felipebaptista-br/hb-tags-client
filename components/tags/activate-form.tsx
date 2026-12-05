"use client"

import React, { useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, FormProvider, useForm } from "react-hook-form"
import { ListFilterIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import ProfileField, { RequiredMark } from "@/components/tags/profile-fields"
import {
  buildActivateDefaults,
  buildActivateFormSchema,
  fieldGroupLabel,
  groupFields,
  normalizeCategoryFields,
  profileDataFromValues,
  type ActivateFormValues,
} from "@/lib/profile-form"
import PostMyTagActivate from "@/services/tags/POST-me-tag-activate"
import { getCategoryLabel } from "@/lib/category-labels"
import type { Category, CategoryField } from "@/types/tags"

const emptyFields: CategoryField[] = []

function categoryLabel(category: Category): string {
  return getCategoryLabel(category.slug, category.name)
}

function labelForSlug(slug: string, categories: Category[]): string {
  const category = categories.find((item) => item.slug === slug)
  if (category) {
    return categoryLabel(category)
  }
  return getCategoryLabel(slug)
}

export default function ActivateForm({
  tagId,
  categories,
}: {
  tagId: string
  categories: Category[]
}): React.JSX.Element {
  const router = useRouter()
  const [formError, setFormError] = useState<string | null>(null)
  const [selectedSlug, setSelectedSlug] = useState("")

  const selectedCategory = useMemo(
    () => categories.find((category) => category.slug === selectedSlug) ?? null,
    [categories, selectedSlug],
  )
  const schemaFields = useMemo(
    () => normalizeCategoryFields(selectedCategory?.fields_schema?.fields ?? emptyFields),
    [selectedCategory],
  )
  const fieldsRef = useRef(schemaFields)
  fieldsRef.current = schemaFields
  const grouped = useMemo(() => groupFields(schemaFields), [schemaFields])

  const form = useForm<ActivateFormValues>({
    resolver: (values, context, options) =>
      zodResolver(buildActivateFormSchema(fieldsRef.current))(values, context, options),
    defaultValues: buildActivateDefaults(emptyFields),
  })
  const isSubmitting = form.formState.isSubmitting

  function selectCategory(next: string): void {
    const nextFields = normalizeCategoryFields(
      categories.find((category) => category.slug === next)?.fields_schema?.fields ?? emptyFields,
    )
    form.reset(buildActivateDefaults(nextFields, next))
    setSelectedSlug(next)
  }

  async function onSubmit(data: ActivateFormValues): Promise<void> {
    setFormError(null)
    const categorySlug = data.category_slug.trim()
    const profileData = profileDataFromValues(
      (data.profile ?? {}) as Record<string, unknown>,
      fieldsRef.current,
    )
    try {
      const response = await PostMyTagActivate(tagId, {
        category_slug: categorySlug,
        profile_data: profileData,
      })
      if (!response.ok) {
        setFormError(activateErrorMessage(response.error))
        return
      }
      router.push("/home")
    } catch {
      setFormError("Não foi possível ativar a pulseira. Tente novamente.")
    }
  }

  return (
    <FormProvider {...form}>
      <form
        className="flex flex-col gap-8 pb-8"
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
      >
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Ativação</p>
          <h1 className="text-3xl font-bold tracking-tight">Ativar pulseira</h1>
          <p className="text-sm text-muted-foreground">
            Pulseira <span className="break-all font-medium text-foreground">{tagId}</span>. Escolha a
            categoria e informe os dados de quem vai usá-la.
          </p>
        </div>

        <FieldGroup>
          <Controller
            name="category_slug"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="activate-category"
                  className="inline-flex items-center gap-1.5"
                >
                  <ListFilterIcon className="size-3.5 text-muted-foreground" aria-hidden />
                  <span className="inline-flex items-center gap-1">
                    Categoria
                    <RequiredMark />
                  </span>
                </FieldLabel>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2 text-muted-foreground">
                    <ListFilterIcon className="size-4" aria-hidden />
                  </span>
                  <Select
                    value={field.value || null}
                    disabled={isSubmitting}
                    onValueChange={(value) => {
                      selectCategory(value ?? "")
                    }}
                  >
                    <SelectTrigger
                      id="activate-category"
                      className="h-11 w-full rounded-2xl border-input bg-background pr-4 pl-10 text-sm data-[size=default]:h-11"
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder="Escolha a categoria">
                        {field.value ? labelForSlug(field.value, categories) : null}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.slug}>
                          {categoryLabel(category)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </FieldGroup>

        {selectedCategory && schemaFields.length === 0 ? (
          <p className="rounded-2xl bg-background px-5 py-4 text-sm text-muted-foreground">
            Esta categoria não tem campos de perfil. Você ainda pode ativar a pulseira.
          </p>
        ) : null}

        {grouped.map(({ group, fields }) => (
          <section key={group} className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold tracking-tight">{fieldGroupLabel[group]}</h2>
            <FieldGroup>
              {fields.map((profileField) => (
                <ProfileField key={profileField.key} field={profileField} disabled={isSubmitting} />
              ))}
            </FieldGroup>
          </section>
        ))}

        {formError ? <p className="text-sm text-destructive">{formError}</p> : null}

        <div className="sticky bottom-0 z-30 -mx-4 border-t border-foreground/5 bg-cream/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 w-full rounded-2xl bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
          >
            {isSubmitting ? <Spinner /> : null}
            Ativar pulseira
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}

function activateErrorMessage(error: string): string {
  switch (error) {
    case "conflict":
      return "Esta pulseira não pode ser ativada."
    case "invalid_body":
      return "Os dados enviados são inválidos ou grandes demais. Confira o formulário e tente novamente."
    case "not_found":
      return "Pulseira não encontrada."
    default:
      return "Não foi possível ativar a pulseira. Tente novamente."
  }
}
