import React from 'react'
import { FaArrowRight } from "react-icons/fa";



const Navbar = () => {


  return (
    <div className='bg-gray-200 flex justify-between py-4 px-48 items-center'>
        <div>
            <h1 className='text-2xl font-bold'>Lo<span className='text-orange-500'>go</span></h1>
        </div>


        <div>

         <ul className='flex gap-12 text-lg text-blue-700'>
            <li><a href='/'>Home</a></li>
            <li><a href='/about'>About</a></li>
            <li><a href='/contact'>Contact</a></li>
         </ul>
        </div>


        <div className=' flex gap-4'>
            <a href='/signup'
             className='bg-gray-300 py-2 px-6 rounded-4xl text-black'>
               Sign up
            </a>

            <a href='/login' className='bg-orange-500 py-2 px-6 rounded-4xl text-white flex items-center gap-2'>
                Log in
                <FaArrowRight />
            </a>
    </div>
    </div>
  )
}

export default Navbar