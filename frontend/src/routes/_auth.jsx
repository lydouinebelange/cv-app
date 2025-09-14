import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
    beforeLoad: ({ context }) => {
        if (!context.auth) {
            throw redirect ({
                search: {
                    redirect: location.href
                },
                to: '/login'
            })
        }
    },
  component: RouteComponent,

})

function RouteComponent() {
  return <Outlet />
}
