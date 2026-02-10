import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import React from 'react'
import footer from '../assets/more/13.jpg'
import Logo from '../assets/more/logo1.png'
import foot from '../assets/more/24.jpg'
const Footer = () => {
  return (
    <> 
    <div style={{backgroundImage:`url(${footer})`}} className='flex pb-5 px-72 pt-30 items-center justify-between'>
      <div>
        <img className='w-20 h-20' src={Logo} alt="" />
        <h1 className='text-5xl py-4 text-[#331A15]'>Espresso Emporium</h1>
        <p className='py-3'>Always ready to be your friend. Come & Contact with us to share your memorable moments, to share with your best companion.</p>
        <div className='flex gap-3'>
            <Facebook className='text-[#331A15]'></Facebook>
            <Instagram></Instagram>
            <Twitter></Twitter>
            <Linkedin></Linkedin>
        </div>
        <h1 className='text-5xl mt-5 text-[#331A15]'>Get in Touch</h1>
        <div className='my-5 space-y-2'>
            <div className='flex gap-3'>
                <Phone></Phone>
                <p>+88 01533 333 333</p>
            </div>
            <div className='gap-3 flex'>
                <Mail></Mail>
                <p>khanrokon5712gmail.com</p>
            </div>
            <div className='flex gap-3'>
                <MapPin></MapPin>
                <p>72, Wall street, King Road, Dhaka</p>
            </div>
        </div>
      </div>
      <div>
           <h1 className='text-5xl mb-3 text-[#331A15]'>Connect with Us</h1>
           <form className='space-y-3'>
            <input className='p-2 bg-white w-full' type="text" placeholder='Name' /><br />
            <input className='p-2 bg-white w-full' type="text" placeholder='Email'/><br />
            <textarea name="" placeholder='Message' className='p-2 w-full bg-white' id=""></textarea>
            <input  className='rounded-2xl btn text-[#331A15] border-[#331A15]' type="submit" value='Send Message' />
           </form>
      </div>
    </div>
    <div style={{backgroundImage:`url(${foot})`}}>
        <h1 className='text-center text-xl text-white py-2'>Copyright Espresso Emporium ! All Rights Reserved</h1>
    </div>
    </>
  )
}

export default Footer
