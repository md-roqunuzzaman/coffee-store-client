import React, { use } from 'react'
import { Link, useNavigate } from 'react-router';
import { AuthContext } from './Auth/AuthContext';
import Swal from 'sweetalert2';

const SignUp = () => {
    const {CreateUser}=use(AuthContext)
    const navigate=useNavigate()
    
    const handleSubmit=(e)=>{
        e.preventDefault()
  const form =e.target;
  const fromData=new FormData(form)
  
  const {email,password,...restInfo}=Object.fromEntries(fromData.entries())
console.log(restInfo)
//create user in the firebase
  CreateUser(email,password).then(result=>{
   const userInfo={email,...restInfo,
    creationTime: result.user?.metadata?.creationTime,
                    lastSignInTime: result.user?.metadata?.lastSignInTime
   }
fetch('https://coffe-store-server-puce-ten.vercel.app/users',{
    method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(userInfo)
}).then(res=>res.json()).then(data=>{
   if(data.insertedId){
    Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your account has created successfully",
  showConfirmButton: false,
  timer: 1500
});
 navigate('/signin')
   }
})

    console.log(result)
  }).catch(error=>console.log(error))
    }
  return (
   
 
     <div className='flex  items-center justify-center px-120 my-30'>
         <div className="bg-[#F4F3F0] p-10 w-full ">
         <h1 className="text-5xl font-bold text-[#331A15]">Sign UP now!</h1>
        <form onSubmit={handleSubmit} className="fieldset">
          <label className="label">Name</label>
          <input type="name" className="input w-full" name='name' placeholder="Name" />
          <label className="label">Phone</label>
          <input type="text" className="input w-full" name='phone' placeholder="Phone" />
          <label className="label">Email</label>
          <input type="email" className="input w-full" name='email' placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input w-full" name='password' placeholder="Password" />
          <input type="submit" className='btn text-[#331A15] text-3xl mt-4 bg-[#D2B48C]' value='sign up' />
          <p className='text-2xl mt-2'>Already have an account ? please <Link className='underline' to='/signin'>signin</Link></p>
          
          
        </form>
      </div>
     </div>
    
  
  )
}

export default SignUp
