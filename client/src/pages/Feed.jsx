import React from "react";
import StoriesBar from "../components/StoriesBar";

const Feed = () => {
  return (
    <div className="flex">


      <div className="bg-white w-[75%] h-screen space-y-8 flex flex-col items-center ">
        <div>
          <StoriesBar />
        </div>

        <div>
          <h1>this is posts</h1>

        </div>
      </div>

      <div className="">
        {/* messages */}
        <h1>Sponcered</h1>
        <h1>Recent Messages</h1>

      </div>



    </div>
  );
};

export default Feed;
