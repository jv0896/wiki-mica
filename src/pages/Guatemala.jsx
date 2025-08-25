import Layout from '@/components/Layout'
import { Outlet } from 'react-router'

const Guatemala = () => {
  return (
    <Layout title="Guatemala">
        <Outlet />
    </Layout>
  )
}

export default Guatemala