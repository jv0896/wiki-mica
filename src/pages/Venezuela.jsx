import Layout from "@/components/Layout";
import { Outlet } from "react-router";

const Venezuela = () => {
  return (
    <Layout title="Venezuela">
        <Outlet />
    </Layout>
  );
};

export default Venezuela;
