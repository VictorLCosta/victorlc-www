import { Outlet } from "react-router";
import Header from "../header";

export default function Layout() {
  return (
    <>
      <Header />
      <main className="flex flex-col items-center w-full h-full relative">
        <Outlet />
      </main>
    </>
  );
}
