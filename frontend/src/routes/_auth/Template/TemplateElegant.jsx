import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/Template/TemplateElegant')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_auth/Template/TemplateElegant"!</div>
}
