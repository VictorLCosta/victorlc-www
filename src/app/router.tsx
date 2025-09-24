import Layout from "@/components/layout";
import { useMemo } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

const convert = () => (m: any) => {
  const { default: Component, ...rest } = m;
  return {
    ...rest,
    Component,
  };
};

export const createAppRouter = () =>
  createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          lazy: () => import("./pages/home").then(convert())
        }
      ],
    },
    {
      path: "*",
      lazy: () => import("./pages/not-found").then(convert())
    },
  ]);

export function AppRouter() {
  const router = useMemo(() => createAppRouter(), []);

  return <RouterProvider router={router} />;
}
