import ListItem from '#/components/listItem'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <main>
      <div className="flex flex-col gap-4">
        <ListItem
          image="public\Homemade-Brownies-Recipe-1-of-1.jpg"
          antall={16}
          sted="Myrens Verksted 6H"
          hvordanFinne="Inne på Reiduns kontor."
          beskrivelse="Brownies"
          tilgjengeligTil={new Date('2026-04-17')}
        />
        <ListItem
          image="public\processed-22BFBA42-E0E1-4EAF-8472-755813D9649D.jpeg"
          antall={1}
          sted="Myrens Verksted 6H"
          hvordanFinne="Kjøleskapet i tredje etasje."
          beskrivelse="Monstera Adonsonii"
          tilgjengeligTil={new Date('2026-06-17')}
        />
        <ListItem
          image="public\processed-555F3922-5F8B-4C29-98B7-2E1FA0ABA11C.jpeg"
          antall={10}
          sted="Myrens Verksted 6H"
          hvordanFinne="Kjøleskapet i tredje etasje."
          beskrivelse="Gullranke"
        />
        <ListItem
          image="public\processed-EB583296-6AF4-4FE8-B270-27C52F989E45.jpeg"
          antall={7}
          sted="Myrens Verksted 6H"
          hvordanFinne="Kjøleskapet i tredje etasje."
          beskrivelse="Monstera Adonsonii"
        />
        <ListItem
          image="public\processed-F9BF9CA7-2A9E-404D-8C5E-52598596288E.jpeg"
          antall={2}
          sted="Myrens Verksted 6H"
          hvordanFinne="Kjøleskapet i tredje etasje."
          beskrivelse="Gullranke"
        />
      </div>
    </main>
  )
}
