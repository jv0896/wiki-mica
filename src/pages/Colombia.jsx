import Layout from '@/components/Layout'
import { Outlet } from 'react-router'

const Colombia = () => {
  return (
    <Layout title="Colombia">
        <Outlet />
    </Layout>
  )
}

export default Colombia