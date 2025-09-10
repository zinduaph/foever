import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { backendUrl, currency } from '../App'
import { toast } from 'react-toastify'

const List = () => {
  const [list,setList] = useState([])

  const fetchList = async ({token} = {}) => {

    try {
      const response = await axios.get(backendUrl + "/api/product/list",{headers:{token}})
    if(response.data.success){
      setList(response.data.product)
    } else {
      toast.error(response.data.message)
    }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(backendUrl + `/api/product/remove`,id,{headers:{token}})
      if(response.data.success){
        toast.success(response.data.message)
        // this has been done because of when admin delete the item
        await fetchList()
      } else{
        toast.error(error.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchList()
  },[])
  return (
    <>
    <p>All products</p>
      <div className='flex flex-col gap-2'>
        {/** All products are displayed here */}
        <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
          <b>image</b>
          <b>name</b>
          <b>category</b>
          <b>price</b>
          <b className='items-center'>action</b>
        </div>
          {
            list.map((item,index)=> (
             <div key={index} className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm '>
               <img src={item.image[0]} alt="" />
               <b>{item.name}</b>
               <b>{item.categorie}</b>
               <b>{currency}{item.price}</b>
               <b onClick={() => removeProduct(item._id)}>x</b>
             </div>
            ))
          }
      </div>
    </>
  )
}

export default List
