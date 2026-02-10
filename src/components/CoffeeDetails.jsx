import { ChevronLeft } from 'lucide-react'
import React from 'react'
import { Link, useLoaderData } from 'react-router'

const CoffeeDetails = () => {
    const coffee=useLoaderData()
    console.log(coffee)
    const {details,name,photo,price,supplier,taste}=coffee
  return (
    <div className='my-20'> 
    
    <div className='flex-col px-76 items-center '>
      <Link to='/'>  <h1 className='flex text-2xl mb-10 items-center'>  <ChevronLeft />Back to home</h1></Link>
     <div className='flex items-center justify-between p-30 gap-20 bg-[#F4F3F0]'>
        <img src={photo} alt="" />
     <div className='space-y-3'>
    <h1 className='text-3xl'> Name : {name}</h1>
    <p>Title : {details}</p>
    <p>Taste : {taste}</p>
    <p>Supplier : {supplier}</p>
    <p>Price : {price}</p>
     </div>
     </div>
    </div>
    </div>
  )
}

export default CoffeeDetails
