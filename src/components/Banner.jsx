import React from 'react'
import banner from '../assets/more/3.png'
import icon1 from '../assets/icons/1.png'
import icon2 from '../assets/icons/2.png'
import icon3 from '../assets/icons/3.png'
import icon4 from '../assets/icons/4.png'

const Banner = () => {
  return (
    // <div className='h-[500px] w-full bg-no-repeat mb-5' style={{backgroundImage: `url(${banner})`,backgroundSize:'cover'}}>
    //   <div className='px-50 py-40'>
    //    <h1 className='text-5xl'>Would you like a Cup of Delicious Coffee?</h1>
    //    <p>It's coffee time - Sip & Savor - Relaxation in every sip! Get the nostalgia back!! Your companion of every moment!!! Enjoy the beautiful moments and make them memorable.</p>
    //     <button className='btn bg-[#E3B577]'>Learn More</button>
    //   </div>
    // </div>
    <>
    <div 
  className='h-[600px] w-full bg-no-repeat  flex justify-center items-center ' 
  style={{ 
    backgroundImage: `url(${banner})`, 
    backgroundSize: 'cover', // Full area cover korbe
    backgroundPosition: 'left center' // Image-er bam diker coffee cup ke prioritize korbe
  }}
>
  {/* Text Content */}
  <div className=' ml-120 pl-50 text-white'>
    <h1 className='text-5xl font-serif mb-4'>Would you like a Cup of Delicious Coffee?</h1>
    <p className='w-4/6 mb-6'>It's coffee time - Sip & Savor - Relaxation in every sip! Get the nostalgia back!! Your companion of every moment!!! Enjoy the beautiful moments and make them memorable.</p>
    <button className='bg-[#E3B577] px-6 py-2 text-black'>Learn More</button>
  </div>
</div>
<div className='grid grid-cols-2 gap-5 md:grid-cols-4 bg-[#ECEAE3] px-72 py-14'>
    <div>
        <img src={icon1} alt="" />
        <h3 className='text-4xl my-2'>Awesome Aroma</h3>
        <p>You will definitely be a fan of the design & aroma of your coffee</p>
        </div>
    <div>
      <img src={icon2} alt="" />
        <h3 className='text-4xl my-2'>High Quality</h3>
        <p>We served the coffee to you maintaining the best quality</p>
    </div>
    <div>
     <img src={icon3} alt="" />
        <h3 className='text-4xl my-2'>Pure Grades</h3>
        <p>The coffee is made of the green coffee beans which you will love</p>
    </div>
    <div>
        <img src={icon4} alt="" />
        <h3 className='text-4xl my-2'>Proper Roasting</h3>
        <p>Your coffee is brewed by first roasting the green coffee beans</p>
    </div>
</div>
    </>
  )
}

export default Banner
