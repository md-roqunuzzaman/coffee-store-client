import React, { use } from 'react'
import CoffeeCard from './CoffeeCard'
import { Coffee } from 'lucide-react'
import { PiSignOutBold } from "react-icons/pi";
import { FaUser } from "react-icons/fa";
import sideImage1 from '../assets/more/1.png'
import CoffeeImg1 from '../assets/cups/Rectangle 10.png'
import CoffeeImg2 from '../assets/cups/Rectangle 11.png'
import CoffeeImg3 from '../assets/cups/Rectangle 12.png'
import CoffeeImg4 from '../assets/cups/Rectangle 13.png'
import CoffeeImg5 from '../assets/cups/Rectangle 14.png'
import CoffeeImg6 from '../assets/cups/Rectangle 15.png'
import CoffeeImg7 from '../assets/cups/Rectangle 16.png'
import CoffeeImg8 from '../assets/cups/Rectangle 9.png'
import Banner from './Banner'
import { Link } from 'react-router'
import { AuthContext } from './Auth/AuthContext'
      const promise=fetch('https://coffe-store-server-puce-ten.vercel.app/coffees').then(res=>res.json())
const Home = () => {
    const data=use(promise)
    console.log(data)
    const {user,signout}=use(AuthContext)

    const handleSignOut=()=>{
  signout().then(()=>console.log('SignOut Success')).catch(error=>console.log(error))
    }
  return (
    <> 
     <Banner></Banner>
    
    <div className='mt-30 relative'>
        <p className='text-center'>--- Sip & Savor ---</p>
        <h1 className='text-center mt-2 text-5xl'>Our Popular Products</h1>
        <img className='z-10 absolute top-0 pointer-events-none left-0' src={sideImage1} alt="" />
    <div className='flex gap-2 justify-center items-center'>
          <Link to='/coffeeForm'><div className='text-center mt-4'>  <button className='btn bg-[#E3B577] '><span className=' text-2xl'>add coffee</span> <Coffee></Coffee> </button></div>
</Link>
<div className='text-center mt-4'>
    { user && <button onClick={handleSignOut} className='flex text-2xl btn bg-[#E3B577]'><PiSignOutBold />Signout</button>}
</div>
{user && <Link to='/users'><div className='text-center text-2xl mt-4 btn bg-[#E3B577]'><FaUser />viewUser</div>
    </Link>}
</div>
        <div className='grid grid-cols-1 mt-12 px-72 gap-6 md:grid-cols-2'>
      {data.map(coffee=><CoffeeCard coffee={coffee}></CoffeeCard>)}
    </div>
    <div className='my-30'>
       <p className='text-center'>Follow Us Now</p>
       <h1 className='text-center mt-2 text-5xl'>Follow on Instagram</h1>
       <div className='px-72 mt-5 gap-3 grid grid-cols-4'>
        <img src={CoffeeImg1} alt="" />
        <img src={CoffeeImg2} alt="" />
        <img src={CoffeeImg3} alt="" />
        <img src={CoffeeImg4} alt="" />
        <img src={CoffeeImg5} alt="" />
        <img src={CoffeeImg6} alt="" />
        <img src={CoffeeImg7} alt="" />
        <img src={CoffeeImg8} alt="" />
       </div>
    </div>
    </div>
    </>
  )
}

export default Home
