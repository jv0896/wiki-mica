import Layout from '@/components/Layout'
import { Outlet } from 'react-router'

const Mexico = () => {
  return (
    <Layout title="México">
        <Outlet />
    </Layout>
  )
}

export default Mexico