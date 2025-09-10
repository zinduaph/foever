import React from 'react'
import logo from "../assets/download-removebg-preview.png"
const Navbar = ({setToken}) => {
  return (
    <>
    <div className='flex justify-between items-center p-2'>
      <img src={logo} className='w-15 h-15' alt="" />
<button onClick={() => setToken("")} className='bg-black text-white p-2 font-semibold rounded-md'>logout</button>
    </div>
    </>
  )
}

export default Navbar
