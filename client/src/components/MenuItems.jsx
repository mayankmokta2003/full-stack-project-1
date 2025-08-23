import {
  BluetoothConnectedIcon,
  LucideTouchpad,
  MessagesSquare,
  SearchIcon,
  User,
  Users,
} from "lucide-react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const MenuItems = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-col items-center justify-center  ">
      {/* <h1>feed</h1> */}

      <div className="flex gap-2 cursor-pointer ml-4 mt-10 space-y-6 " onClick={() => navigate("/messages")}>
        <MessagesSquare />
        <p>Messages</p>
      </div>



{/* <div className={({isActive})=> `flex gap-2 cursor-pointer mt-10 ${isActive ? 'bg-indigo-50 text-indigo-700' :
'hover: bg-gray-50'}`} onClick={() => navigate("/messages")}>
        <MessagesSquare />
        <p>messages</p>
      </div> */}





      <div className="flex gap-2 cursor-pointer ml-4 mt-5 space-y-6" onClick={() => navigate("/connections")}>
        <Users />
        <p>Conections</p>
      </div>

      <div className="flex gap-2 cursor-pointer ml-4 mt-5 space-y-6" onClick={() => navigate("/discover")}>
        <SearchIcon />
        <p>Discover</p>
      </div>

      <div className="flex gap-2 cursor-pointer ml-4 mt-5 space-y-6" onClick={() => navigate("/profile")}>
        <User />
        <p>Profile</p>
      </div>


      




    </div>
  );
};

export default MenuItems;
