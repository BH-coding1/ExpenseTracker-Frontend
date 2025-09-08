import { createFileRoute } from '@tanstack/react-router'
import LoginForm from '@/components/LoginForm'
export const Route = createFileRoute('/(auth)/Login/')({
  component: RouteComponent,
})
import Layout from '@/components/Layout'
function RouteComponent() {
  return <Layout>
    <LoginForm/>
    </Layout>
}
