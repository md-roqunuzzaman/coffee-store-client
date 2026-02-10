import React, { use, useContext, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { AuthContext } from './Auth/AuthContext'
import Swal from 'sweetalert2'


const SignIn = () => {
    const {SignInUser}=useContext(AuthContext)
    const [error,setError]=useState('')
    const navigate=useNavigate()
    const location=useLocation()
    const handleSubmit=(e)=>{
        e.preventDefault();
        setError('')
    const form =e.target;
    const formData=new FormData(form)
    const {email,password}=Object.fromEntries(formData.entries())
    console.log(email,password)
  SignInUser(email,password).then(result=>{
    console.log(result)
   const updateUser={email,
    lastSignInTime: result.user?.metadata?.lastSignInTime
   }

   fetch('https://coffe-store-server-puce-ten.vercel.app/users',{
     method: 'PATCH', 
                    headers: {
                        'content-type': 'application/json'
                    }, 
                    body: JSON.stringify(updateUser)
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log('after update patch ', data)
                        Swal.fire({
  title: "Sign in Success!",
  icon: "success",
  draggable: true
}).then(()=>{
form.reset();
 navigate( location.state ||'/')
})
                       
                    });
  }).catch(error=>{
    console.log(error)
    if (error.code === 'auth/wrong-password') {
    setError('Wrong password. Try again.')
  } 
  else if (error.code === 'auth/user-not-found') {
    setError('No account found with this email.')
  }
  else {
    setError('Something went wrong. Please try again.')
  }
  })
    }
  return (
     <div className='flex  items-center justify-center px-120 my-30'>
         <div className="bg-[#F4F3F0] p-10 w-full ">
         <h1 className="text-5xl font-bold text-[#331A15]">Sign IN now!</h1>
        <form onSubmit={handleSubmit} className="fieldset">
          <label className="label">Email</label>
          <input type="email" className="input w-full" name='email' placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input w-full" name='password' placeholder="Password" />
          <input type="submit" className='btn text-[#331A15] text-3xl mt-4 bg-[#D2B48C]' value='sign in' />
          <p className='text-2xl mt-2'>New here ? please <Link className='underline' to='/signup'>signup</Link></p>
          {error && <p className='text-red-500 mt-2'>{error}</p>}
          
          
        </form>
      </div>
     </div>
  )
}

export default SignIn
