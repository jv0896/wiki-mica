import Layout from '@/components/Layout'
import { Outlet } from 'react-router'

const CostaRica = () => {
  return (
    <Layout title="Costa Rica">
        <Outlet />
    </Layout>
  )
}

export default CostaRica