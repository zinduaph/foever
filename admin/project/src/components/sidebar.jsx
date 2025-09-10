import React from 'react'
import list from "../assets/list-svgrepo-com.svg"
import box from "../assets/package-svgrepo-com.svg"
import {Link} from "react-router-dom"
const Sidebar = () => {
  return (
    <div className='w-[18%] min-h-screen border-r-2'>
      <div className='flex flex-col gap-3 pt-6 pl-[20%]  text-[20px]'>
        <Link className='flex items-center gap-3 border boder-gray-300 border-r-0 px-3 py-2 rounded-l' to='/add'>
        <i className='fa-solid fa-plus border p-2 rounded-full text-black'></i>
        <p className='hidden md:block'>Add item</p>
        </Link>

        <Link className='flex items-center gap-3 border boder-gray-300 border-r-0 px-3 py-2 rounded-l' to='/list'>
        <img src={list} className='w-10 h-10' alt="" />
        <p className='hidden md:block'>list item</p>
        </Link>

        <Link className='flex items-center gap-3 border boder-gray-300 border-r-0 px-3 py-2 rounded-l' to='/orders'>
        <img src={box} className='w-10 h-10' alt="" />
        <p className='hidden md:block'>orders</p>
        </Link>
      </div>
    </div>
  )
}

export default Sidebar
