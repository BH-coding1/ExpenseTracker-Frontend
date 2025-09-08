import { createFileRoute } from '@tanstack/react-router'
import api from '@/lib/axios'
import { useAuth } from '@/context/authcontext'
export const Route = createFileRoute('/(auth)/Register/')({
  component: RouteComponent,
})
import Layout from '@/components/Layout'
import RegisterForm from '@/components/RegisterForm'
function RouteComponent() {
  return(
  
  <Layout >
    <RegisterForm/>
  </Layout>) 
  
}
