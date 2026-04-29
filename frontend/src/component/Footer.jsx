import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className=' flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text text-sm'>


        <div>
            <img src={assets.logo} className='mb-12 w-32' alt=''/>
            <p className='w-full md:w-2/3 text-gray-600'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Obcaecati quae incidunt nostrum porro modi doloremque, voluptatum harum libero velit unde odit quis nihil voluptatem quas ipsum repellendus consequatur debitis non?</p>
        </div>

        <div>
            <p className='font-medium text-xl mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>HOME</li>
                <li>ABOUT</li>
                <li>DELIVERY</li>
                <li>Privacy Policy</li>

            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>9860528614</li>
                <li>rojanb448@gmail.com</li>
            </ul>
        </div>

        </div>

        <div>
            <hr/>
            <p className='py-5 text-sm text-center'> Copyright 2025@ forever.com - All Rights Reserved</p>
        </div>
      
    </div>
  )
}

export default Footer
