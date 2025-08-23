import React from "react";
import { PlusCircle, PlusCircleIcon } from "lucide-react";

const StoriesBar = () => {
  return (
    <div className="m-5">
      <div className="rounded-md border-2 border-dashed border-indigo-500 h-37 w-30 flex flex-col items-center justify-center cursor-pointer">
        <div className="">
          <PlusCircleIcon className="bg-indigo-500 rounded-full h-8 w-8 text-white" />
        </div>
        <div>
          <h1>Create Story</h1>
        </div>
      </div>
    </div>
  );
};

export default StoriesBar;
