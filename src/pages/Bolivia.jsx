import Layout from '@/components/Layout'
import { Outlet } from 'react-router'

const Bolivia = () => {
  return (
    <Layout title="Bolivia">
        <Outlet />
    </Layout>
  )
}

export default Bolivia