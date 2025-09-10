import React, { useState } from 'react'
import axios from "axios"

import { backendUrl } from '../App'
function Login({setToken}) {
    const [email,setEmail] = useState('')
    const [password, setPassword] = useState('')
    const onSubmit = async (e) => {
  try {
    e.preventDefault()
    const response = await axios.post(`${backendUrl}/api/user/admin`,{email,password})
    if(response.data.success){
      setToken(response.data.token)
    } else {
      toast.error(response.data.message)
    }
  } catch (error) {
    
  }
    }
  return (
    <div className='min-h-screen items-center flex justify-center m-auto w-full'>
      <div className=' p-5   bg-[#fcfcfc] border border-gray-800 rounded-md w-80 '>
        <h1 className='text-2xl text-gray-700 text-center font-semibold'>Admin panel</h1>

        <form onSubmit={onSubmit}>
         <div>
            <p className='text-sm font-medium text-gray-700 mb-2'>Email</p>
            <input onChange={(e) => setEmail(e.target.value)} className='rounded-md  px-2 py-3 border border-gray-400 outline-none' value={email} type="email" placeholder='your@gmail.com' />
         </div>
          <div>
            <p className='text-sm font-medium text-gray-700 mb-2'>pasword</p>
            <input onChange={(e) => setPassword(e.target.value)} className='rounded-md  px-2 py-3 border border-gray-400 outline-none' type="password" value={password} placeholder='enter password' />
         </div>
         <button  className='mt-2 w-full py-2 px-4 bg-black text-white rounded-md'>login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
