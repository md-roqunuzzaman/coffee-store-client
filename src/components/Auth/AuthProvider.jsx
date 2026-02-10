import React, { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '../firebase/firebase.init'

const AuthProvider = ({children}) => {
    const [user,setUser]=useState(null)
    const [loading,setLoading]=useState(true)

    const CreateUser=(email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
     const SignInUser=(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
     }

     const signout=()=>{
        setLoading(true)
        return signOut(auth)
     }
    useEffect(()=>{
         const Unsubscribe=onAuthStateChanged(auth,(currentUser)=>{
        setUser(currentUser)
    setLoading(false)
    return ()=>{
        Unsubscribe()
    }
     })
    },[])
    const UserInfo={
        CreateUser,
        SignInUser,
        user,
        loading,
        signout
    }
  return (
   <AuthContext.Provider value={UserInfo}>
{children}
   </AuthContext.Provider>
  )
}

export default AuthProvider
