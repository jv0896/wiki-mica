import Layout from '@/components/Layout'
import { Outlet } from 'react-router'

const Honduras = () => {
  return (
    <Layout title="Honduras">
        <Outlet />
    </Layout>
  )
}

export default Honduras