import React from 'react'
import Logo from '../assets/more/logo1.png'
import LogoBg from '../assets/more/15.jpg'
const Header = () => {
  return (
    <div>
      <div className='flex justify-center items-center gap-2' style={{
        backgroundImage: `url(${LogoBg})`,
        // backgroundSize: 'cover',
        // backgroundPosition: 'center'
      }}>
        <img className='w-16 h-24' src={Logo} alt="" />
        <h1 className='text-5xl text-white '>Espresso Emporium</h1>
      </div>
    </div>
  )
}

export default Header
