import React from "react"
import { Route, Routes } from "react-router-dom"
import Messages from "./pages/Messages"
import ChatBox from "./pages/ChatBox"
import Feed from "./pages/feed"
import Login from "./pages/Login"
import Discover from "./pages/Discover"
import Profile from "./pages/Profile"
import CreatePost from "./pages/CreatePost"
import Connections from "./pages/Connections"

function App() {
  

  return (
  <>

  <Routes>

    <Route path="/" element={<Login />}>
      <Route index element={<Feed/>}/>
      <Route path="messages" element={<Messages/>}/>
      <Route path="messages/:userId" element={<ChatBox/>}/>
      <Route path="connections" element={<Connections/>}/>
      <Route path="discover" element={<Discover/>}/>
      <Route path="profile" element={<Profile/>}/>
      <Route path="profile/:profileId" element={<Profile/>}/>
      <Route path="create-post" element={<CreatePost/>}/>
      
    </Route>


  </Routes>
  
  
  </>
  )
}

export default App
