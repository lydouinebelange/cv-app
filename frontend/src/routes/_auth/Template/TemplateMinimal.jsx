import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/Template/TemplateMinimal')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_auth/Template/TemplateMinimal"!</div>
}
