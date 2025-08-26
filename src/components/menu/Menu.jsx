import React from 'react'
import logo from "../../assets/logo.png"
import Images from '../Images'
import Buttons from '../Buttons'
const Menu = () => {
  return (
<section>
    <nav>
    <div className="container max-w-[1320px] mx-auto">
        <div className="navber flex justify-between items-center py-[15px] ">
            <div className="logo">
                <Images src={logo} className='w-[150px]'/>
            </div>

            <div className="nav-list">
                <ul className='flex gap-8 text-lg font-semibold text-[#10386D]  '>
                    <li className='relative after:absolute after:contents-[""] after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-black after:duration-300'>
                        <a href="#home">Home</a>
                    </li>
                    <li className='relative after:absolute after:contents-[""] after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-black after:duration-300'>
                        <a href="#about">About</a>
                    </li>
                    <li className='relative after:absolute after:contents-[""] after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-black after:duration-300'>
                        <a href="#products">Products</a>
                    </li>
                    <li className='relative after:absolute after:contents-[""] after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-black after:duration-300'>
                        <a href="#shop">Shop</a>
                    </li>
                    <li className='relative after:absolute after:contents-[""] after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-black after:duration-300'>
                        <a href="#blog">Blog</a>
                    </li>
                    <li className='relative after:absolute after:contents-[""] after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-black after:duration-300'>
                        <a href="#contact">Contact</a>
                    </li>
                </ul>
              
            </div>
            <Buttons text="Shop Now" className='hover:bg-[#10386D] hover:text-white  duration-300 rounded-xl border-4 border-solid border-[#10386D]'/>
        </div>
        </div>
    </nav> 



    
</section>
  )
}

export default Menu