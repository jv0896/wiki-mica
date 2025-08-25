import Layout from '@/components/Layout'
import { Outlet } from 'react-router'

const Canada = () => {
  return (
    <Layout title="Canada">
        <Outlet />
    </Layout>
  )
}

export default Canada