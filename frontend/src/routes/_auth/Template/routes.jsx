import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/Template/routes')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_auth/Template/routes"!</div>
}
