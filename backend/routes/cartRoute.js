import express from 'express'
import { addCart, getCart, updateCart } from '../controllers/cartControler.js'
import authUser from '../middleware/auth.js'


const cartRoute = express.Router()

cartRoute.post('/addcart',authUser,addCart)
cartRoute.post('/update',authUser,updateCart)
cartRoute.post('/get',authUser,getCart)

export default cartRoute