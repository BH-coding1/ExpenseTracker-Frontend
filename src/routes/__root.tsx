import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanstackDevtools } from '@tanstack/react-devtools'
import { QueryClient } from '@tanstack/react-query'


type RouterContextType = {
  queryClient:QueryClient
}
export const Route = createRootRouteWithContext<RouterContextType>()({
  component: Root,
  notFoundComponent:NotFound,
})
  
function Root(){
  return(
      <>
      <Outlet />
    </>
  )
}

function NotFound(){
  return(
    <p>404 Not Found</p>
  )
}
  

