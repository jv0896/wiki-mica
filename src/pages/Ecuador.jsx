import Layout from '@/components/Layout'
import { Outlet } from 'react-router'

const Ecuador = () => {
  return (
    <Layout title="Ecuador">
        <Outlet />
    </Layout>
  )
}

export default Ecuador