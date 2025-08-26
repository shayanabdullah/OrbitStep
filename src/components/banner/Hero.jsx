import React from 'react'
import banner from '../../assets/banner.png'
import Images from '../Images'
import './banner.css'
import Buttons from '../Buttons'
const Hero = () => {

    return (
        <section className='bg-[#10386D] py-[40px] relative '>
            <div className="container">
                <div className="row flex items-center gap-4 ">
                    <div className="banner-text w-1/2">
                    <h5 className='text-white text-[14px] font-medium'>Stride in Style – Summer Shoes Are Here!</h5>
                        <h1 className='text-5xl font-semibold text-white leading-[64px]'>Step Into Summer – Discover<span className='block'> Our Latest Shoe</span>
                            Collection</h1>
                        <p className='text-white text-lg font-medium pt-[20px] leading-8'>Experience style, comfort, and innovation
                            with every step
                            <span className='block'> Drive innovation and maximize opportunities with</span>
                            our forward-thinking solutions
                        </p>

                        <Buttons text='BUY NOW' className='mt-[30px] hover:bg-transparent hover:text-white duration-300 border border-white' />
                    </div>
                    <div className="banner-img w-1/2 h-[550px] ">
                        <div className="overlay-p w-full h-full relative">
                            <div className="ring h-[550px] w-[550px] bg-transparent border-8 border-white outline-0 rounded-full absolute ">
                            </div>
                            <div className="overlay h-[450px] w-[450px] bg-white rounded-full absolute   ">

                            </div>

                            <div className="w-full h-full ">
                                <div className="slider  overflow-hidden w-full h-full">
                                <div className="img ">
                                        <Images src={banner} className='banner-img'/>
                                        </div>
                                </div>
                                   
                            </div>

                        </div>


                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero