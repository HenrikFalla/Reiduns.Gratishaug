import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/giBort')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/giBort"!</div>
}
