import React, { use } from 'react'
import { Navigate, useLocation } from 'react-router'
import { AuthContext } from './AuthContext'

const PrivateRoute = ({children}) => {
    const {user,loader}=use(AuthContext)
    const location =useLocation()
    console.log(location)
     if(loader){
    return <span className="loading loading-bars loading-xl"></span>
   }
    if(!user){
    return <Navigate  to='/signup'></Navigate>
    }
  return children
}

export default PrivateRoute
