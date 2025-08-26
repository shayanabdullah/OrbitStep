import React from 'react'
import Images from '../Images'
import card1 from '../../assets/card-1.png'
import card2 from '../../assets/card-3.png'
import card3 from '../../assets/card-2.png'
import Buttons from '../Buttons'
const CardSection = () => {
  return (
<section className='py-[98px]'>
    <div className="container">
        <div className="text-center">
            <h1 className='text-5xl font-semibold font-sans pb-12'>CATAGORIES</h1>
        </div>
        <div className="row flex items-center gap-5">
            <div className="card-1 w-1/3  ">
            <div className="w-full bg-[#86bedf] px-5 py-5 text-center flex flex-col justify-center items-center">
                <h2 className='text-2xl font-semibold font-serif'>Mens Collections</h2>
        <Images src={card1}/>
        <Buttons text='Explore All' className="border-none"/>
            </div>
            </div>
            <div className="card-2 w-1/3  ">
            <div className="w-full bg-[#eaabee] px-5 py-5 text-center flex flex-col justify-center items-center">
                <h2 className='text-2xl font-semibold font-serif pb-[20px]'>Womens Collections</h2>
        <Images src={card2}/>
        <Buttons text='Explore All' className="border-none"/>
            </div>
            </div>
            <div className="card-3 w-1/3  ">
            <div className="w-full bg-[#9ff264] px-8 py-8 text-center flex flex-col justify-center items-center">
                <h2 className='text-2xl font-semibold font-serif pb-2'>Sports Collections</h2>
        <Images src={card3}/>
        <Buttons text='Explore All' className="border-none"/>
            </div>
            </div>
        </div>
    </div>
</section>
  )
}

export default CardSection