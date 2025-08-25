import Layout from "@/components/Layout";
import React from "react";
import { Outlet } from "react-router";

const Peru = () => {
  return (
    <Layout title="Perú">
        <Outlet />
    </Layout>
  );
};

export default Peru;
