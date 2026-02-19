// import React from 'react'

import { Button } from "@/components/ui/button"
import { useUser } from "@clerk/clerk-react"
import { Link, Outlet, useLocation } from "react-router-dom"
import { firebaseDb } from "../../config/firebaseConfig"
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useContext, useEffect } from "react";
import { UserDetailContext } from "../../context/userDetailContext";
import Header from "@/components/custom/header";
import PromptBox from "@/components/custom/promptBox";
import MyProjects from "@/components/custom/myProjects";

const Workspace = () => {

  const { user, isLoaded } = useUser()
  const location = useLocation()

  const {userDetail, setUserDetail} = useContext(UserDetailContext)

  useEffect(()=>{
      user && CreateNewUser() 
  },[user])

  const CreateNewUser = async() => {
    // if user already exist in DB
    // console.log("primaryEmailAddress:",user.primaryEmailAddress)
    // console.log("primaryEmailAddress:",user.emailAddress)
    if(user){
    const docRef = doc(firebaseDb, "users", user?.primaryEmailAddress?.emailAddress??'');
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      console.log("Document data:", docSnap.data());
      setUserDetail(docSnap.data())
    } else {
      // insert new user
      const data ={
           fullName:user?.fullName,
              email:user?.primaryEmailAddress?.emailAddress,
              createdAt:new Date(),
              credits:10,
      }
      await setDoc(doc(firebaseDb, "users",
             user?.primaryEmailAddress?.emailAddress??''), 
             {
              ...data
             }
             );
            setUserDetail(data)
    }
    // if Not then only create new user record
  }


  if (!user && isLoaded) {
    return <div>Please Sign in to access the Workspace.
      <Link to={"/"}>
        <Button>SignIn</Button>
      </Link>
    </div>
  }
  }
  return (
    <div>
      <Header/>
      {location.pathname === "/workspace" &&
        <div>
        <PromptBox/>
        <MyProjects/>
        </div>}
      
      <Outlet />
    </div>
  )
}

export default Workspace