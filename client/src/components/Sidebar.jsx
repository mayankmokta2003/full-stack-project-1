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

      <div>
        <img
          src="./images/people.png"
          className="h-10  "
          onClick={() => navigate("/")}
        />
        <hr />
      </div>

      <div>
        <MenuItems />
      </div>
      <div className="mt-40 ml-4">
        <Link to="/create-post" className="flex">
          <PlusCircle />
          <h1>Create Post</h1>
        </Link>
      </div>

      <div>
        <div>
          <UserButton />
          <div>
            <h1>mayank</h1>
          </div>
        </div>
      </div>

      <LogOut onClick={signOut} />
    </div>
  );
};

export default Sidebar;
