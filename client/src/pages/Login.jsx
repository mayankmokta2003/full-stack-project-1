import React from 'react'
import { SignIn } from '@clerk/clerk-react'

const Login = () => {
  return (
    <div className="flex items-center justify-center gap-x-40 m-40 ">

    <div NclassName="">
    {/* <div NclassName="">
    <img src="./images/appicon.png" NclassName="h-10  "/>
    <p>ping</p>
    </div> */}
    
      <div NclassName="flex mb-4">
      <img src="./images/people.png" NclassName="h-10  "/>
      <div>
      <img src="./images/rating.png" NclassName="h-5  "/>
      <p>Used by 12k+ developers</p>
      </div>
      </div>
    
      <h1 NclassName="text-5xl mb-[20px] font-bold text-blue-800">More than just friends truly connect</h1>
      <h4 NclassName="text-2xl text-blue-900 ">connect with global community on ping.</h4>
    
    </div>
    
    <div>
    <SignIn />
    </div>

    <div>
      
    </div>
    
    
    </div>
  )
}

export default Login
