import { Eye, Pencil, Trash } from 'lucide-react'
import React from 'react'

import {  Link } from 'react-router'
import Swal from 'sweetalert2'

const CoffeeCard = ({coffee,coffees,setCoffees}) => {
   const {photo,price,name,_id,quantity}=coffee


   const handleDelete=(id)=>{
   
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    fetch(`https://coffe-store-server-puce-ten.vercel.app/coffees/${id}`,{
    method:'DELETE'
   }).then(res=>res.json())
   .then(data=>{
    console.log('delete',data)
     if(data.deletedCount){
        Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
    }
    const remaining = coffees.filter(cof => cof._id !== id);
              setCoffees(remaining);
})
   
  }
});
   }
   
  return (
   
        <div className="card card-side bg-[#F5F4F1] p-5 shadow-sm ">
            <figure>
                <img
                    src={photo}
                    alt="Movie" />
            </figure>
            <div className="flex mt-8 w-full justify-around">
                <div>
                    <h2 className="">{name}</h2>
                    <p>Price: {price}</p>
                    <p>Quantity: {quantity}</p>
                </div>
                <div className="card-actions justify-end">
                    <div className="join join-vertical space-y-2">
                        <Link to={`/coffees/${_id}`}>
                       
                            <button className="btn bg-[#D2B48C] text-[#D2B48C]  join-item"><Eye className='fill-white'></Eye></button>
                        </Link>
                        <Link to={`/coffeeUpdate/${_id}`}>
                            <button className="btn bg-[#3C393B] text-[#3C393B] join-item"><Pencil className='fill-white'></Pencil></button>
                        </Link>
                        <button onClick={() => handleDelete(_id)} className="btn text-[#EA4744] bg-[#EA4744] join-item"><Trash className='fill-white'></Trash></button>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default CoffeeCard
