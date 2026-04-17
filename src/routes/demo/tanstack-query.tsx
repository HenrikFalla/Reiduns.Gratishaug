import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'

export const Route = createFileRoute('/demo/tanstack-query')({
  component: TanStackQueryDemo,
})

function TanStackQueryDemo() {
  const { data } = useQuery({
    queryKey: ['todos'],
    queryFn: () =>
      Promise.resolve([
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' },
      ]),
    initialData: [],
  })

  return (
    <div className="px-4 py-10">
      <div className="page-wrap">
        <div className="island-shell rounded-3xl px-6 py-8 sm:px-10">
          <h1 className="mb-4 text-2xl font-semibold text-[var(--sea-ink)]">
          TanStack Query Simple Promise Handling
        </h1>
        <ul className="mb-4 space-y-2">
          {data.map((todo) => (
            <li
              key={todo.id}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-3 shadow-[0_12px_26px_color-mix(in_oklab,var(--palm)_10%,transparent)]"
            >
              <span className="text-lg font-semibold text-[var(--sea-ink)]">
                {todo.name}
              </span>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </div>
  )
}
