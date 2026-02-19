// import React from 'react'
import { SignInButton, UserButton, useUser } from "@clerk/clerk-react"
import logo from "../../assets/Gen_PPT_logo.webp"
import { Button } from '../ui/button'
import { Link, useLocation } from "react-router-dom"
import {  GemIcon } from "lucide-react"
import { useContext } from "react"
import { UserDetailContext } from "../../../context/userDetailContext"


const Header = () => {
  const { user } = useUser()
  const location = useLocation()
 const {userDetail, setUserDetail} = useContext(UserDetailContext)
  
  

  console.log("location.pathname",location.pathname)
  // if(location.pathname ==='/workspace'){
  //   return null
  // }
  return (
    <div className='flex items-center justify-between align-middle shadow-2xl p-2'>
      <img src={logo} alt='logo' width={40} height={40} />

      {!user ?
        <SignInButton mode="modal">
          <Button>Get Started</Button>
        </SignInButton>
        :
        <div className="flex items-center gap-5">
          <UserButton  />
         {location.pathname.includes('workspace')?
         (<div className="flex gap-3 items-center bg-orange-100 rounded-full p-2 px-3">
          <GemIcon/>{userDetail?.credits??0}
         </div>)
         :
        ( <Link to="/workspace">
            <Button>Go to Workspace</Button>
          </Link>)
        } 
        </div>
       
      }
    </div>
  )
}

export default Header