import React from 'react'
import { useState } from 'react'
import upload from "../assets/upload-svgrepo-com.svg"
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
function Add({token}) {
  const [image1,setImage1] = useState(false)
  const [image2,setImage2] = useState(false)
  const [image3,setImage3] = useState(false)
  const [image4,setImage4] = useState(false)

  const [name,setName] = useState('')
  const [description,setDescription] = useState('')
  const [categorie,setCategorie] = useState('men')
  const [subCategorie,setSubCategorie] =useState('morden')
  const [price,setPrice] = useState('')
  const [size,setSize] = useState([])
  const [bestseller, setBestseller] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData
      formData.append("name",name)
      formData.append("description",description)
      formData.append("categorie",categorie)
      formData.append("subCategorie",subCategorie)
      formData.append("price",price)
      formData.append("size",JSON.stringify(size))
      formData.append("bestseller",bestseller)
       // i am using the && oparater even it the admin does not add all the photos they be aploaded with no error
     if (image1)  formData.append("image1",image1)
    if  (image2)  formData.append("image2",image2)
     if (image3)  formData.append("image3",image3)
     if (image4)  formData.append("image4",image4)

      const response = await axios.post(backendUrl + '/api/product/add', formData, { headers: { token: token } })
     if(response.data.success){
     setName('')
     setDescription('')
     setImage1(false)
     setImage2(false)
     setImage3(false)
     setImage4(false)
     setPrice('')
     toast.success(response.data.message)
     } else {
      toast.error(response.data.message)
     } 

    } catch (error) {
      console.error(error)
      toast.error(error.message)
    }
  }
  return (
    <form onSubmit={onSubmit}  className='flex flex-col items-start gap-3'>
      <div>
        <h1 className='mb-2'>upload image</h1>
      </div>

      <div className='flex gap-2'>
        <label htmlFor="image1">
          <img src={image1  ?   URL.createObjectURL(image1) : upload   } className='w-20 border' alt="" />
          <input onChange={e => setImage1(e.target.files[0])} type="file"  id="image1" hidden/>
        </label>
         <label htmlFor="image2">
                   <img src={image2  ?   URL.createObjectURL(image2): upload} className='w-20' alt="" />
          <input onChange={e => setImage2(e.target.files[0])} type="file"  id="image2" hidden/>
        </label>
         <label htmlFor="image3">
                    <img src={image3  ?   URL.createObjectURL(image3):upload} className='w-20' alt="" />
          <input onChange={ e => setImage3(e.target.files[0])} type="file"  id="image3" hidden/>
        </label>
         <label htmlFor="image4">
                    <img src={image4  ?   URL.createObjectURL(image4):upload} className='w-20' alt="" />
          <input onChange={e => setImage4(e.target.files[0])}  type="file"  id="image4" hidden/>
        </label>
      </div>

      <div className='w-full'>
        <p className='mb-2'>product name</p>
        <input onChange={(e) => setName(e.target.value)} value={name} className='p-2 w-60  rounded-sm border' type="text" placeholder='type here' />
      </div>
      <div className='w-full'>
      <p className='md-2'>product description</p>
      <textarea onChange={(e) => setDescription(e.target.value)} value={description} className='border p-3 w-90 rounded-sm' placeholder='add description here' id=""></textarea>
      </div>

      <div className='flex flex-col gap-2 sm:flex-row sm:gap-8 '>
        <div>
          <p>category</p>
          <select onChange={(e) => setCategorie(e.target.value)} value={categorie} className='px-3 py-2 '>
         <option value="men">men</option>
         <option value="women">women</option>
         <option value="kids">kids</option>
          </select>
        </div>

         <div>
          <p>sub-category</p>
          <select onChange={(e) => setSubCategorie(e.target.value)} value={subCategorie} className='px-3 py-2'>
         <option value="morden">morden</option>
         <option value="trend">trend</option>
         <option value="classic">classic</option>
          </select>
        </div>

         <div>
          <p className=''>product price</p>
          <input onChange={(e) => setPrice(e.target.value)} value={price} className='p-2 border' type="number" placeholder='40'/>
         </div>


      </div>

      <div>
        <p className='mb-2'>product size</p>
        <div className='flex  gap-3'>
          <div onClick={()=> setSize(Prev => Prev.includes("s")? Prev.filter(item => item !== "s"): [...Prev,"s"])}>
            <p className={`${size.includes("s")? 'bg-pink-100': 'bg-slate-200'} px-3 py-1 cursor-pointer`}>s</p>
          </div>

          <div onClick={()=> setSize(Prev => Prev.includes("m")? Prev.filter(item => item !== "m"): [...Prev,"m"])}>
            <p className={`${size.includes("m")? 'bg-pink-100': 'bg-slate-200'} px-3 py-1 cursor-pointer`}>m</p>
          </div>

         <div onClick={()=> setSize(Prev => Prev.includes("l")? Prev.filter(item => item !== "l"): [...Prev,"l"])}>
            <p className={`${size.includes("l")? 'bg-pink-100': 'bg-slate-200'} px-3 py-1 cursor-pointer`}> l</p>
          </div>

         <div onClick={()=> setSize(Prev => Prev.includes("xl")? Prev.filter(item => item !== "xl"): [...Prev,"xl"])}>
            <p className={`${size.includes("xl")? 'bg-pink-100': 'bg-slate-200'} px-3 py-1 cursor-pointer`}>xl</p>
          </div>

         <div onClick={()=> setSize(Prev => Prev.includes("xxl")? Prev.filter(item => item !== "xxl"): [...Prev,"xxl"])}>
            <p className={`${size.includes("xxl") ? 'bg-pink-100': 'bg-slate-200'} px-3 py-1 cursor-pointer`}>xxl</p>
          </div>

        </div>
      </div>

      <div className='flex gap-2 mt-2'>
        <input onChange={() => setBestseller(prev => !prev)} checked={bestseller} type="checkbox" id='bestseller'/>
        <label className='cursor-pointer' htmlFor="bestseller">add to bestseller</label>
      </div>
      <button  className='bg-black text-white p-2' type="submit">ADD</button>
    </form>
  )
}

export default Add
