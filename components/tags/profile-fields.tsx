"use client"

import React from "react"
import {
  Controller,
  useFieldArray,
  useFormContext,
  type Control,
  type FieldValues,
} from "react-hook-form"
import {
  AlertTriangleIcon,
  AlignLeftIcon,
  CalendarDaysIcon,
  ListChecksIcon,
  ListFilterIcon,
  ListIcon,
  MailIcon,
  MapPinIcon,
  PawPrintIcon,
  PhoneIcon,
  PillIcon,
  PlusIcon,
  SyringeIcon,
  Trash2Icon,
  UserIcon,
  UsersIcon,
} from "lucide-react"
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
import type { CategoryField, FieldType } from "@/types/tags"

const inputBaseClassName =
  "h-11 w-full rounded-2xl border-input bg-background py-2 pr-4 text-sm"
const inputWithIconClassName = `${inputBaseClassName} pl-10`
const inputPlainClassName = `${inputBaseClassName} px-4`
const textareaBaseClassName =
  "min-h-24 w-full rounded-2xl border-input bg-background px-4 py-3 text-sm"
const textareaWithIconClassName = `${textareaBaseClassName} pl-10`
const selectTriggerBaseClassName =
  "h-11 w-full rounded-2xl border-input bg-background pr-4 text-sm data-[size=default]:h-11"
const selectTriggerWithIconClassName = `${selectTriggerBaseClassName} pl-10`
const selectTriggerPlainClassName = `${selectTriggerBaseClassName} pl-4`
const panelClassName = "rounded-2xl bg-background"
const addButtonClassName =
  "h-11 w-full rounded-2xl border border-dashed border-border/80"
const removeBlockButtonClassName = "h-11 w-full rounded-2xl"
const removeIconButtonClassName = "size-11 shrink-0 rounded-2xl"

export function RequiredMark(): React.JSX.Element {
  return (
    <span className="font-semibold text-destructive" aria-hidden="true">
      *
    </span>
  )
}

function ProfileFieldLabel({
  htmlFor,
  label,
  required,
  icon,
}: {
  htmlFor?: string
  label: string
  required?: boolean
  icon?: React.ReactNode
}): React.JSX.Element {
  return (
    <FieldLabel htmlFor={htmlFor} className="inline-flex items-center gap-1.5">
      {icon}
      <span className="inline-flex items-center gap-1">
        {label}
        {required ? <RequiredMark /> : null}
      </span>
    </FieldLabel>
  )
}

type ControlIconKind =
  | "user"
  | "phone"
  | "calendar"
  | "list"
  | "pill"
  | "filter"
  | "align"
  | "mail"
  | "map"
  | "paw"
  | "syringe"
  | "alert"
  | "users"

function iconByKey(key: string, sizeClass: string): React.ReactNode | null {
  const lower = key.toLowerCase()
  if (lower.includes("phone")) {
    return <PhoneIcon className={sizeClass} aria-hidden />
  }
  if (lower.includes("email") || lower.includes("mail")) {
    return <MailIcon className={sizeClass} aria-hidden />
  }
  if (lower.includes("address") || lower.includes("endereco") || lower.includes("endereço")) {
    return <MapPinIcon className={sizeClass} aria-hidden />
  }
  if (lower.includes("allergy") || lower.includes("allerg")) {
    return <AlertTriangleIcon className={sizeClass} aria-hidden />
  }
  if (
    lower.includes("vaccine") ||
    lower.includes("rabies") ||
    lower.includes("vacina") ||
    lower.includes("antirrab")
  ) {
    return <SyringeIcon className={sizeClass} aria-hidden />
  }
  if (lower.includes("breed") || lower.includes("species") || lower.includes("pet")) {
    return <PawPrintIcon className={sizeClass} aria-hidden />
  }
  if (lower.includes("sex") || lower.includes("gender")) {
    return <UsersIcon className={sizeClass} aria-hidden />
  }
  if (lower.includes("name") || lower.includes("tutor") || lower.includes("guardian")) {
    return <UserIcon className={sizeClass} aria-hidden />
  }
  if (lower.includes("birth") || lower.includes("date")) {
    return <CalendarDaysIcon className={sizeClass} aria-hidden />
  }
  if (lower.includes("dose")) {
    return null
  }
  return null
}

function iconForField(field: Pick<CategoryField, "type" | "key">): React.ReactNode {
  const byKey = iconByKey(field.key, "size-3.5 text-muted-foreground")
  if (byKey) {
    return byKey
  }
  switch (field.type as FieldType) {
    case "date":
      return <CalendarDaysIcon className="size-3.5 text-muted-foreground" aria-hidden />
    case "enum":
      return <ListFilterIcon className="size-3.5 text-muted-foreground" aria-hidden />
    case "enum_multi":
      return <ListChecksIcon className="size-3.5 text-muted-foreground" aria-hidden />
    case "textarea":
      return <AlignLeftIcon className="size-3.5 text-muted-foreground" aria-hidden />
    case "text_list":
      return <ListIcon className="size-3.5 text-muted-foreground" aria-hidden />
    case "contacts":
      return <PhoneIcon className="size-3.5 text-muted-foreground" aria-hidden />
    case "medications":
      return <PillIcon className="size-3.5 text-muted-foreground" aria-hidden />
    default:
      return null
  }
}

function FieldControl({
  icon,
  children,
  className,
}: {
  icon?: React.ReactNode | null
  children: React.ReactNode
  className?: string
}): React.JSX.Element {
  return (
    <div className={className ? `relative ${className}` : "relative"}>
      {icon ? (
        <span className="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2 text-muted-foreground">
          {icon}
        </span>
      ) : null}
      {children}
    </div>
  )
}

function controlIcon(type: ControlIconKind): React.ReactNode {
  const className = "size-4"
  switch (type) {
    case "user":
      return <UserIcon className={className} aria-hidden />
    case "phone":
      return <PhoneIcon className={className} aria-hidden />
    case "calendar":
      return <CalendarDaysIcon className={className} aria-hidden />
    case "list":
      return <ListIcon className={className} aria-hidden />
    case "pill":
      return <PillIcon className={className} aria-hidden />
    case "filter":
      return <ListFilterIcon className={className} aria-hidden />
    case "align":
      return <AlignLeftIcon className={className} aria-hidden />
    case "mail":
      return <MailIcon className={className} aria-hidden />
    case "map":
      return <MapPinIcon className={className} aria-hidden />
    case "paw":
      return <PawPrintIcon className={className} aria-hidden />
    case "syringe":
      return <SyringeIcon className={className} aria-hidden />
    case "alert":
      return <AlertTriangleIcon className={className} aria-hidden />
    case "users":
      return <UsersIcon className={className} aria-hidden />
  }
}

function textControlIcon(key: string): React.ReactNode | null {
  return iconByKey(key, "size-4")
}

function inputClassForIcon(icon: React.ReactNode | null | undefined): string {
  return icon ? inputWithIconClassName : inputPlainClassName
}

function textareaClassForIcon(icon: React.ReactNode | null | undefined): string {
  return icon ? textareaWithIconClassName : textareaBaseClassName
}

function selectClassForIcon(icon: React.ReactNode | null | undefined): string {
  return icon ? selectTriggerWithIconClassName : selectTriggerPlainClassName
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
  const labelIcon = iconForField(field)

  switch (field.type) {
    case "textarea":
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: formField, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <ProfileFieldLabel
                htmlFor={name}
                label={field.label}
                required={field.required}
                icon={labelIcon}
              />
              {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
              <div className="relative">
                {labelIcon ? (
                  <span className="pointer-events-none absolute top-3.5 left-3 z-10 text-muted-foreground">
                    {controlIcon("align")}
                  </span>
                ) : null}
                <Textarea
                  {...formField}
                  value={formField.value ?? ""}
                  id={name}
                  disabled={disabled}
                  aria-invalid={fieldState.invalid}
                  className={textareaClassForIcon(labelIcon)}
                />
              </div>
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
              <ProfileFieldLabel
                htmlFor={name}
                label={field.label}
                required={field.required}
                icon={labelIcon}
              />
              {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
              <FieldControl>
                <Input
                  {...formField}
                  value={formField.value ?? ""}
                  id={name}
                  type="url"
                  inputMode="url"
                  placeholder="https://"
                  disabled={disabled}
                  aria-invalid={fieldState.invalid}
                  className={inputPlainClassName}
                />
              </FieldControl>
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
                <ProfileFieldLabel
                  htmlFor={name}
                  label={field.label}
                  required={field.required}
                  icon={labelIcon}
                />
                <p className="text-xs text-muted-foreground">
                  {field.hint ?? "Digite a data no formato DD/MM/AAAA."}
                </p>
                <FieldControl icon={controlIcon("calendar")}>
                  <Input
                    value={displayValue}
                    id={name}
                    type="text"
                    inputMode="numeric"
                    autoComplete="bday"
                    placeholder="DD/MM/AAAA"
                    disabled={disabled}
                    aria-invalid={fieldState.invalid}
                    className={inputWithIconClassName}
                    onBlur={formField.onBlur}
                    onChange={(event) => {
                      formField.onChange(maskBrDateInput(event.target.value))
                    }}
                  />
                </FieldControl>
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
              <div
                className={`flex items-center justify-between gap-3 px-4 py-3 ${panelClassName}`}
              >
                <div className="flex flex-col gap-1">
                  <ProfileFieldLabel
                    htmlFor={name}
                    label={field.label}
                    required={field.required}
                    icon={labelIcon}
                  />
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
          render={({ field: formField, fieldState }) => {
            const selectedLabel =
              (field.options ?? []).find((option) => option.value === formField.value)?.label ??
              null
            return (
              <Field data-invalid={fieldState.invalid}>
                <ProfileFieldLabel
                  htmlFor={name}
                  label={field.label}
                  required={field.required}
                  icon={labelIcon}
                />
                {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
                <FieldControl icon={controlIcon("filter")}>
                  <Select
                    value={formField.value || null}
                    onValueChange={formField.onChange}
                    disabled={disabled}
                  >
                    <SelectTrigger
                      id={name}
                      className={selectClassForIcon(controlIcon("filter"))}
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder="Selecione">{selectedLabel}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {(field.options ?? []).map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldControl>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )
          }}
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
                <ProfileFieldLabel label={field.label} required={field.required} icon={labelIcon} />
                {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
                <div className={`flex flex-col gap-2 p-4 ${panelClassName}`}>
                  {(field.options ?? []).map((option) => {
                    const checked = selected.includes(option.value)
                    return (
                      <label
                        key={option.value}
                        className="flex cursor-pointer items-center gap-2 text-sm"
                      >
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
    default: {
      const fieldIcon = textControlIcon(field.key)
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: formField, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <ProfileFieldLabel
                htmlFor={name}
                label={field.label}
                required={field.required}
                icon={labelIcon}
              />
              {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
              <FieldControl icon={fieldIcon}>
                <Input
                  {...formField}
                  value={formField.value ?? ""}
                  id={name}
                  type="text"
                  maxLength={field.maxLength}
                  disabled={disabled}
                  aria-invalid={fieldState.invalid}
                  className={inputClassForIcon(fieldIcon)}
                />
              </FieldControl>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      )
    }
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
            <ProfileFieldLabel
              label={field.label}
              required={field.required}
              icon={iconForField(field)}
            />
            {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
            <div className="flex flex-col gap-3">
              {items.map((item, index) => (
                <div key={`${name}-${index}`} className="flex gap-2">
                  <FieldControl icon={controlIcon("list")} className="min-w-0 flex-1">
                    <Input
                      value={item ?? ""}
                      disabled={disabled}
                      className={inputWithIconClassName}
                      placeholder="Item"
                      onChange={(event) => {
                        const next = [...items]
                        next[index] = event.target.value
                        formField.onChange(next)
                      }}
                    />
                  </FieldControl>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-lg"
                    disabled={disabled}
                    className={removeIconButtonClassName}
                    onClick={() => formField.onChange(items.filter((_, current) => current !== index))}
                  >
                    <Trash2Icon />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="secondary"
                size="lg"
                disabled={disabled}
                className={addButtonClassName}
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
      <ProfileFieldLabel
        label={field.label}
        required={field.required}
        icon={iconForField(field)}
      />
      {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
      <div className="flex flex-col gap-4">
        {fields.map((item, index) => (
          <div key={item.id} className={`flex flex-col gap-3 p-4 ${panelClassName}`}>
            <Controller
              name={`${name}.${index}.name`}
              control={control}
              render={({ field: formField, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <ProfileFieldLabel
                    htmlFor={`${name}.${index}.name`}
                    label="Nome"
                    required
                    icon={<UserIcon className="size-3.5 text-muted-foreground" aria-hidden />}
                  />
                  <FieldControl icon={controlIcon("user")}>
                    <Input
                      {...formField}
                      value={formField.value ?? ""}
                      id={`${name}.${index}.name`}
                      disabled={disabled}
                      aria-invalid={fieldState.invalid}
                      className={inputWithIconClassName}
                    />
                  </FieldControl>
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Controller
              name={`${name}.${index}.phone`}
              control={control}
              render={({ field: formField, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <ProfileFieldLabel
                    htmlFor={`${name}.${index}.phone`}
                    label="Telefone"
                    required
                    icon={<PhoneIcon className="size-3.5 text-muted-foreground" aria-hidden />}
                  />
                  <FieldControl icon={controlIcon("phone")}>
                    <Input
                      {...formField}
                      value={formField.value ?? ""}
                      id={`${name}.${index}.phone`}
                      type="tel"
                      disabled={disabled}
                      aria-invalid={fieldState.invalid}
                      className={inputWithIconClassName}
                    />
                  </FieldControl>
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Button
              type="button"
              variant="destructive"
              disabled={disabled || fields.length <= (field.minItems ?? 0)}
              className={removeBlockButtonClassName}
              onClick={() => remove(index)}
            >
              <Trash2Icon />
              Remover contato
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="secondary"
          size="lg"
          disabled={disabled}
          className={addButtonClassName}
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
      <ProfileFieldLabel
        label={field.label}
        required={field.required}
        icon={iconForField(field)}
      />
      {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
      <div className="flex flex-col gap-4">
        {fields.map((item, index) => (
          <div key={item.id} className={`flex flex-col gap-3 p-4 ${panelClassName}`}>
            <Controller
              name={`${name}.${index}.name`}
              control={control}
              render={({ field: formField, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <ProfileFieldLabel
                    htmlFor={`${name}.${index}.name`}
                    label="Medicamento"
                    required
                    icon={<PillIcon className="size-3.5 text-muted-foreground" aria-hidden />}
                  />
                  <FieldControl icon={controlIcon("pill")}>
                    <Input
                      {...formField}
                      value={formField.value ?? ""}
                      id={`${name}.${index}.name`}
                      disabled={disabled}
                      aria-invalid={fieldState.invalid}
                      className={inputWithIconClassName}
                    />
                  </FieldControl>
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Controller
              name={`${name}.${index}.dose`}
              control={control}
              render={({ field: formField, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <ProfileFieldLabel htmlFor={`${name}.${index}.dose`} label="Dose" />
                  <FieldControl>
                    <Input
                      {...formField}
                      value={formField.value ?? ""}
                      id={`${name}.${index}.dose`}
                      disabled={disabled}
                      aria-invalid={fieldState.invalid}
                      className={inputPlainClassName}
                    />
                  </FieldControl>
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Button
              type="button"
              variant="destructive"
              disabled={disabled}
              className={removeBlockButtonClassName}
              onClick={() => remove(index)}
            >
              <Trash2Icon />
              Remover
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="secondary"
          size="lg"
          disabled={disabled}
          className={addButtonClassName}
          onClick={() => append({ name: "", dose: "" })}
        >
          <PlusIcon />
          Adicionar medicamento
        </Button>
      </div>
    </Field>
  )
}
