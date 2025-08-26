import React from 'react'

const Buttons = ({className, text}) => {
  return (
    <button className={`py-3 px-[40px] bg-white    text-lg font-medium  cursor-pointer ${className}`}>{text}</button>
  )
}

export default Buttons