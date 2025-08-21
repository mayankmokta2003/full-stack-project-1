import React from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import { X, Menu } from "lucide-react";

export const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="flex w-full h-screen">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}/>

      <div className=" flex-1 ">
        <Outlet />
      </div>

      {sidebarOpen ? (
        <X onClick={() => setSidebarOpen(false)} />
      ) : (
        <Menu onClick={() => setSidebarOpen(true)} />
      )}
    </div>
  );
};
