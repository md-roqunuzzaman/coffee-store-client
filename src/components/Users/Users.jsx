import { ChevronLeft, Trash } from 'lucide-react'
import React, { use } from 'react'
import { Link } from 'react-router'
import Swal from 'sweetalert2'
     
const promise=fetch('https://coffe-store-server-puce-ten.vercel.app/users').then(res=>res.json())
const Users = () => {
    const Users=use(promise)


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
     fetch(`https://coffe-store-server-puce-ten.vercel.app/users/${id}`,{
            method:"DELETE"
        }).then(res=>res.json())
        .then(data=>{
            if(data.deletedCount){
Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
            }
        })
  }
});
       
    }
    console.log(Users)
  return (
 <div className='my-20'>
    <Link to='/'>  <h1 className='pt-10 pl-30 flex text-2xl mb-10 items-center'>  <ChevronLeft />Back to home</h1></Link>
    
       <div className='flex justify-center mt-10 items-center'>
         
      <table className='border-collapse text-2xl table-zebra table w-3/4'>
        <thead>
            <tr>
                <th>No</th>
               
                <th>Name</th>
                <th>Phone</th>
                 <th>Email</th>
                 <th>Actions</th>
            </tr>
        </thead>
        <tbody>
              {Users.map((user, index) => <tr key={user._id}>
                                <th>
                                    {index + 1}
                                </th>
                                <td>
                                    <div className="flex items-center gap-3">
                                       
                                        <div>
                                            <div className="font-bold">{user.name}</div>
                                           
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    {user.phone}
                                </td>
                                <td>{user.email}</td>
                                <th>
                                   
                                    <button onClick={() => handleDelete(user._id)} className="btn btn-xs"><Trash></Trash></button>
                                </th>
                            </tr>)
                        }
        </tbody>
      </table>
    </div>
 </div>
  )
}

export default Users
