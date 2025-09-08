import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'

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
  

