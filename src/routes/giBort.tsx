import { useForm } from '@tanstack/react-form'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/giBort')({
  component: RouteComponent,
})

function RouteComponent() {
  const form = useForm({
    defaultValues: {
      beskrivelse: 'Brownies',
      image: 'https://placehold.co/600x400',
      sted: '6H',
      hvordanFinne: 'Kjøleskapet i tredje etasje.',
      antall: 1,
      tilgjengeligTil: Date.now() + 1000 * 60 * 60 * 24 * 30,
    },
    onSubmit: ({ value }) => {
      console.log(value)
    },
  })

  const stedOptions = [
    { label: 'Trondheim', value: 'Trondheim' },
    { label: 'Bergen', value: 'Bergen' },
    { label: 'Lindern', value: 'Lindern' },
    { label: 'Myrens Verksted 6H', value: '6H' },
    { label: 'Myrens Verksted 3L', value: '3L' },
  ] as const

  const [antall, setAntall] = useState(1)

  const handleIncrement = (value: number) => {
    setAntall(value + 1)
  }

  const handleDecrement = (value: number) => {
    setAntall(value - 1)
  }

  return (
    <div className="px-4 py-10">
      <form className="flex flex-col gap-4" onSubmit={form.handleSubmit}>
        <label htmlFor="beskrivelse">Beskrivelse</label>
        <input
          className="border border-[var(--line)] rounded-xl px-4 py-2"
          type="text"
          name="beskrivelse"
          placeholder="Kort beskrivelse av hva du vil gi bort."
        />
        <label htmlFor="tilgjengeligTil">Tilgjengelig til</label>
        <input
          className="border border-[var(--line)] rounded-xl px-4 py-2"
          type="date"
          name="tilgjengeligTil"
        />
        <label htmlFor="image">Last opp bilde</label>
        <input
          className="border border-[var(--line)] rounded-xl px-4 py-2"
          type="file"
          name="image"
        />
        <label htmlFor="sted">Sted</label>
        <select
          className="border border-[var(--line)] rounded-xl px-4 py-2"
          name="sted"
          defaultValue={form.state.values.sted}
        >
          {stedOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <label htmlFor="hvordanFinne">Hvordan finne</label>
        <p className="text-sm text-[var(--sea-ink-soft)]">
          Beskriv kort hvordan man finner fram til tingen du vil gi bort.
        </p>
        <input
          className="border border-[var(--line)] rounded-xl px-4 py-2"
          type="textarea"
          name="hvordanFinne"
        />
        <label htmlFor="antall">Antall</label>
        <div className="flex items-center gap-2">
          <button
            className="cursor-pointer"
            type="button"
            onClick={() => handleDecrement(antall)}
          >
            -
          </button>
          <input
            className="border border-[var(--line)] rounded-xl px-4 py-2 field-sizing-content w-16"
            type="number"
            name="antall"
            min={1}
            step={1}
            value={antall}
            onChange={(e) => setAntall(Number(e.target.value))}
          />
          <button
            className="cursor-pointer"
            type="button"
            onClick={() => handleIncrement(antall)}
          >
            +
          </button>
        </div>

        <button
          className="cursor-pointer px-3 py-1.5 border border-[var(--line)] rounded-xl"
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  )
}
