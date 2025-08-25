import Layout from '@/components/Layout'
import { Outlet } from 'react-router'

const Argentina = () => {
  return (
    <Layout title="Argentina">
        <Outlet />
    </Layout>
  )
}

export default Argentina