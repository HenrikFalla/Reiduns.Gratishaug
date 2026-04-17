import { useStore } from '@tanstack/react-form'

import { useFieldContext, useFormContext } from '#/hooks/demo.form-context'

export function SubscribeButton({ label }: { label: string }) {
  const form = useFormContext()
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl border border-[var(--chip-line)] bg-[color-mix(in_oklab,var(--palm)_86%,white)] px-6 py-2 font-semibold text-[color-mix(in_oklab,var(--palm)_18%,white)] shadow-[0_12px_26px_color-mix(in_oklab,var(--palm)_16%,transparent)] transition hover:-translate-y-0.5 hover:bg-[color-mix(in_oklab,var(--palm)_92%,white)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lagoon)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-base)] disabled:opacity-50"
        >
          {label}
        </button>
      )}
    </form.Subscribe>
  )
}

function ErrorMessages({
  errors,
}: {
  errors: Array<string | { message: string }>
}) {
  return (
    <>
      {errors.map((error) => (
        <div
          key={typeof error === 'string' ? error : error.message}
          className="text-red-500 mt-1 font-bold"
        >
          {typeof error === 'string' ? error : error.message}
        </div>
      ))}
    </>
  )
}

export function TextField({
  label,
  placeholder,
}: {
  label: string
  placeholder?: string
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <div>
      <label
        htmlFor={label}
        className="mb-1 block text-xl font-bold text-[var(--sea-ink)]"
      >
        {label}
        <input
          value={field.state.value}
          placeholder={placeholder}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-2 text-[var(--sea-ink)] shadow-[0_1px_0_var(--inset-glint)_inset] outline-none placeholder:text-[color-mix(in_oklab,var(--sea-ink-soft)_70%,transparent)] focus-visible:ring-2 focus-visible:ring-[var(--lagoon)]"
        />
      </label>
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </div>
  )
}

export function TextArea({
  label,
  rows = 3,
}: {
  label: string
  rows?: number
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <div>
      <label
        htmlFor={label}
        className="mb-1 block text-xl font-bold text-[var(--sea-ink)]"
      >
        {label}
        <textarea
          value={field.state.value}
          onBlur={field.handleBlur}
          rows={rows}
          onChange={(e) => field.handleChange(e.target.value)}
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-2 text-[var(--sea-ink)] shadow-[0_1px_0_var(--inset-glint)_inset] outline-none placeholder:text-[color-mix(in_oklab,var(--sea-ink-soft)_70%,transparent)] focus-visible:ring-2 focus-visible:ring-[var(--lagoon)]"
        />
      </label>
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </div>
  )
}

export function Select({
  label,
  values,
}: {
  label: string
  values: Array<{ label: string; value: string }>
  placeholder?: string
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <div>
      <label
        htmlFor={label}
        className="mb-1 block text-xl font-bold text-[var(--sea-ink)]"
      >
        {label}
      </label>
      <select
        name={field.name}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-2 text-[var(--sea-ink)] shadow-[0_1px_0_var(--inset-glint)_inset] outline-none focus-visible:ring-2 focus-visible:ring-[var(--lagoon)]"
      >
        {values.map((value) => (
          <option key={value.value} value={value.value}>
            {value.label}
          </option>
        ))}
      </select>
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </div>
  )
}
