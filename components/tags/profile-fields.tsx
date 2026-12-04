"use client"

import React from "react"
import {
  Controller,
  useFieldArray,
  useFormContext,
  type Control,
  type FieldValues,
} from "react-hook-form"
import { PlusIcon, Trash2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { formatIsoDateToBr, maskBrDateInput } from "@/lib/profile-form"
import type { CategoryField } from "@/types/tags"

const inputClassName = "h-11 rounded-full bg-background px-4"
const textareaClassName = "min-h-24 rounded-3xl bg-background px-4 py-3"

export function RequiredMark(): React.JSX.Element {
  return (
    <span className="text-destructive" aria-hidden="true">
      *
    </span>
  )
}

function ProfileFieldLabel({
  htmlFor,
  label,
  required,
}: {
  htmlFor?: string
  label: string
  required?: boolean
}): React.JSX.Element {
  return (
    <FieldLabel htmlFor={htmlFor}>
      {label}
      {required ? <RequiredMark /> : null}
    </FieldLabel>
  )
}

export default function ProfileField({
  field,
  disabled,
}: {
  field: CategoryField
  disabled: boolean
}): React.JSX.Element {
  const { control } = useFormContext()
  const name = `profile.${field.key}`

  switch (field.type) {
    case "textarea":
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: formField, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <ProfileFieldLabel htmlFor={name} label={field.label} required={field.required} />
              {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
              <Textarea
                {...formField}
                value={formField.value ?? ""}
                id={name}
                disabled={disabled}
                aria-invalid={fieldState.invalid}
                className={textareaClassName}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      )
    case "image":
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: formField, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <ProfileFieldLabel htmlFor={name} label={field.label} required={field.required} />
              {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
              <Input
                {...formField}
                value={formField.value ?? ""}
                id={name}
                type="url"
                inputMode="url"
                placeholder="https://"
                disabled={disabled}
                aria-invalid={fieldState.invalid}
                className={inputClassName}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      )
    case "date":
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: formField, fieldState }) => {
            const rawValue = String(formField.value ?? "")
            const displayValue = rawValue.includes("-")
              ? formatIsoDateToBr(rawValue)
              : rawValue
            return (
              <Field data-invalid={fieldState.invalid}>
                <ProfileFieldLabel htmlFor={name} label={field.label} required={field.required} />
                <p className="text-xs text-muted-foreground">
                  {field.hint ?? "Digite a data no formato DD/MM/AAAA."}
                </p>
                <Input
                  value={displayValue}
                  id={name}
                  type="text"
                  inputMode="numeric"
                  autoComplete="bday"
                  placeholder="DD/MM/AAAA"
                  disabled={disabled}
                  aria-invalid={fieldState.invalid}
                  className={inputClassName}
                  onBlur={formField.onBlur}
                  onChange={(event) => {
                    formField.onChange(maskBrDateInput(event.target.value))
                  }}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )
          }}
        />
      )
    case "bool":
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: formField, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <div className="flex items-center justify-between gap-3 rounded-3xl bg-background px-4 py-3">
                <div className="flex flex-col gap-1">
                  <ProfileFieldLabel htmlFor={name} label={field.label} required={field.required} />
                  {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
                </div>
                <Switch
                  id={name}
                  checked={Boolean(formField.value)}
                  onCheckedChange={formField.onChange}
                  disabled={disabled}
                  aria-invalid={fieldState.invalid}
                />
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      )
    case "enum":
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: formField, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <ProfileFieldLabel htmlFor={name} label={field.label} required={field.required} />
              {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
              <Select
                value={formField.value || undefined}
                onValueChange={formField.onChange}
                disabled={disabled}
              >
                <SelectTrigger
                  id={name}
                  className="h-11 w-full rounded-full bg-background px-4"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  {(field.options ?? []).map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      )
    case "enum_multi":
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: formField, fieldState }) => {
            const selected = Array.isArray(formField.value) ? (formField.value as string[]) : []
            return (
              <Field data-invalid={fieldState.invalid}>
                <ProfileFieldLabel label={field.label} required={field.required} />
                {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
                <div className="flex flex-col gap-2 rounded-3xl bg-background p-4">
                  {(field.options ?? []).map((option) => {
                    const checked = selected.includes(option.value)
                    return (
                      <label key={option.value} className="flex items-center gap-2 text-sm">
                        <Checkbox
                          checked={checked}
                          disabled={disabled}
                          onCheckedChange={(next) => {
                            const on = next === true
                            formField.onChange(
                              on
                                ? [...selected, option.value]
                                : selected.filter((value) => value !== option.value),
                            )
                          }}
                        />
                        <span>{option.label}</span>
                      </label>
                    )
                  })}
                </div>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )
          }}
        />
      )
    case "text_list":
      return <TextListField name={name} field={field} disabled={disabled} />
    case "contacts":
      return <ContactsField name={name} field={field} disabled={disabled} control={control} />
    case "medications":
      return <MedicationsField name={name} field={field} disabled={disabled} control={control} />
    default:
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: formField, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <ProfileFieldLabel htmlFor={name} label={field.label} required={field.required} />
              {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
              <Input
                {...formField}
                value={formField.value ?? ""}
                id={name}
                type="text"
                maxLength={field.maxLength}
                disabled={disabled}
                aria-invalid={fieldState.invalid}
                className={inputClassName}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      )
  }
}

function TextListField({
  name,
  field,
  disabled,
}: {
  name: string
  field: CategoryField
  disabled: boolean
}): React.JSX.Element {
  const { control } = useFormContext()
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: formField, fieldState }) => {
        const items = Array.isArray(formField.value) ? (formField.value as string[]) : []
        return (
          <Field data-invalid={fieldState.invalid}>
            <ProfileFieldLabel label={field.label} required={field.required} />
            {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
            <div className="flex flex-col gap-3">
              {items.map((item, index) => (
                <div key={`${name}-${index}`} className="flex gap-2">
                  <Input
                    value={item ?? ""}
                    disabled={disabled}
                    className={inputClassName}
                    placeholder="Item"
                    onChange={(event) => {
                      const next = [...items]
                      next[index] = event.target.value
                      formField.onChange(next)
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    disabled={disabled}
                    className="size-11 shrink-0 rounded-full"
                    onClick={() => formField.onChange(items.filter((_, current) => current !== index))}
                  >
                    <Trash2Icon />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                disabled={disabled}
                className="h-10 rounded-full"
                onClick={() => formField.onChange([...items, ""])}
              >
                <PlusIcon />
                Adicionar
              </Button>
            </div>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )
      }}
    />
  )
}

function ContactsField({
  name,
  field,
  disabled,
  control,
}: {
  name: string
  field: CategoryField
  disabled: boolean
  control: Control<FieldValues>
}): React.JSX.Element {
  const { fields, append, remove } = useFieldArray({ control, name })
  return (
    <Field>
      <ProfileFieldLabel label={field.label} required={field.required} />
      {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
      <div className="flex flex-col gap-4">
        {fields.map((item, index) => (
          <div key={item.id} className="flex flex-col gap-3 rounded-3xl bg-background p-4">
            <Controller
              name={`${name}.${index}.name`}
              control={control}
              render={({ field: formField, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <ProfileFieldLabel htmlFor={`${name}.${index}.name`} label="Nome" required />
                  <Input
                    {...formField}
                    value={formField.value ?? ""}
                    id={`${name}.${index}.name`}
                    disabled={disabled}
                    aria-invalid={fieldState.invalid}
                    className={inputClassName}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Controller
              name={`${name}.${index}.phone`}
              control={control}
              render={({ field: formField, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <ProfileFieldLabel htmlFor={`${name}.${index}.phone`} label="Telefone" required />
                  <Input
                    {...formField}
                    value={formField.value ?? ""}
                    id={`${name}.${index}.phone`}
                    type="tel"
                    disabled={disabled}
                    aria-invalid={fieldState.invalid}
                    className={inputClassName}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Button
              type="button"
              variant="outline"
              disabled={disabled || fields.length <= (field.minItems ?? 0)}
              className="h-10 rounded-full"
              onClick={() => remove(index)}
            >
              <Trash2Icon />
              Remover contato
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          className="h-10 rounded-full"
          onClick={() => append({ name: "", phone: "" })}
        >
          <PlusIcon />
          Adicionar contato
        </Button>
      </div>
    </Field>
  )
}

function MedicationsField({
  name,
  field,
  disabled,
  control,
}: {
  name: string
  field: CategoryField
  disabled: boolean
  control: Control<FieldValues>
}): React.JSX.Element {
  const { fields, append, remove } = useFieldArray({ control, name })
  return (
    <Field>
      <ProfileFieldLabel label={field.label} required={field.required} />
      {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
      <div className="flex flex-col gap-4">
        {fields.map((item, index) => (
          <div key={item.id} className="flex flex-col gap-3 rounded-3xl bg-background p-4">
            <Controller
              name={`${name}.${index}.name`}
              control={control}
              render={({ field: formField, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <ProfileFieldLabel htmlFor={`${name}.${index}.name`} label="Medicamento" required />
                  <Input
                    {...formField}
                    value={formField.value ?? ""}
                    id={`${name}.${index}.name`}
                    disabled={disabled}
                    aria-invalid={fieldState.invalid}
                    className={inputClassName}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Controller
              name={`${name}.${index}.dose`}
              control={control}
              render={({ field: formField, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={`${name}.${index}.dose`}>Dose</FieldLabel>
                  <Input
                    {...formField}
                    value={formField.value ?? ""}
                    id={`${name}.${index}.dose`}
                    disabled={disabled}
                    aria-invalid={fieldState.invalid}
                    className={inputClassName}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Button
              type="button"
              variant="outline"
              disabled={disabled}
              className="h-10 rounded-full"
              onClick={() => remove(index)}
            >
              <Trash2Icon />
              Remover
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          className="h-10 rounded-full"
          onClick={() => append({ name: "", dose: "" })}
        >
          <PlusIcon />
          Adicionar medicamento
        </Button>
      </div>
    </Field>
  )
}
