import { Outlet, createRootRoute, redirect } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanstackDevtools } from '@tanstack/react-devtools'

import Header from '../components/Header'
import Footer from '../components/Footer'


export const Route = createRootRoute({

  component: () => (
    <>
      {/* <Header /> */}
      
      <Outlet />
      
    
      {/* <Footer/> */}

    </>),
})
