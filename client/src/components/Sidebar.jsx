import React from "react";
import { Link, useNavigate } from "react-router-dom";
import MenuItems from "./MenuItems";
import { LogOut, PlusCircle, User } from "lucide-react";
import { UserButton, useClerk } from "@clerk/clerk-react";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();

  const { signOut } = useClerk();

  return (
    <div
      className={`bg-amber-100 h-screen w-50 ${
        sidebarOpen ? "translate-x-0" : "max-sm:-translate-x-full"
      }`}
    >
      {/* <Link to="/messages">
        <User />
        <h1>mmmmm</h1>
        </Link> */}

      <div className="m-5">
        <img
          src="./images/people.png"
          className="h-10  "
          onClick={() => navigate("/")}
        />
        <hr className="mt-5" />
      </div>

      <div>
        <MenuItems />
      </div>
      <div className="mt-5 ml-2 mb-70 mr-2 h-10 bg-indigo-500 flex justify-center items-center text-white rounded-md">
        <Link to="/create-post" className="flex">
          <PlusCircle />
          <h1>Create Post</h1>
        </Link>
      </div>
      <hr />

      <div className="flex items-center  gap-10 ml-5 mt-3">

        <div>
          <UserButton />
          <h1>Mayank</h1>
          <h1>mayank.mokta</h1>
        </div>

        <div>
          <LogOut onClick={signOut} />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
