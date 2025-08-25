import Layout from "@/components/Layout";
import React from "react";
import { Outlet } from "react-router";

const Chile = () => {
  return (
    <Layout title="Chile">
        <Outlet />
    </Layout>
  );
};

export default Chile;
