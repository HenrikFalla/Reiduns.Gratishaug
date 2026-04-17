import { useState } from 'react'

export default function ListItem({
  image,
  antall,
  sted,
  hvordanFinne,
  beskrivelse,
  tilgjengeligTil,
}: {
  image: string
  antall: number
  sted: string
  hvordanFinne: string
  beskrivelse: string
  tilgjengeligTil?: Date | null
}) {
  const title = `Antall: ${antall} stk. Sted: ${sted} Hvordan finne: ${hvordanFinne}`
  const [availableAntall, setAvailableAntall] = useState(antall)
  return (
    <div className="flex flex-col gap-2 lg:flex-row">
      <img
        className="lg:max-w-40 w-full md:max-w-none"
        src={image}
        alt={title}
      />
      <div className="flex flex-row gap-2 mx-4 py-4 mb-6 items-top align-top relative">
        <div className="flex flex-col gap-2">
          <p className="font-bold border border-[var(--line)] rounded-xl px-4 py-2 w-fit bg-[var(--sea-ink)] text-[var(--foam)] mt-0 h-fit">
            {availableAntall} stk.
          </p>
          <button
            onClick={() =>
              setAvailableAntall((prevState) =>
                prevState - 1 > 0 ? prevState - 1 : 0,
              )
            }
            className="lg:hidden cursor-pointer px-3 py-1.5 text-sm text-[var(--sea-ink-soft)] no-underline transition hover:bg-[var(--link-bg-hover)] hover:text-[var(--sea-ink)] rounded-lg border border-[var(--line)]"
          >
            Ta én
          </button>
        </div>
        <div>
          <p className="font-bold text-lg">{beskrivelse}</p>
          {tilgjengeligTil && (
            <p className="text-sm italic">
              {tilgjengeligTil < new Date()
                ? 'Kun i dag!'
                : 'Tilgjengelig til: ' +
                  new Date(tilgjengeligTil).toLocaleDateString()}
            </p>
          )}
          <p>{sted}</p>
          <p>{hvordanFinne}</p>
        </div>
      </div>
    </div>
  )
}
