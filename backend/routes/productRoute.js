import express from "express"
import { addProduct, listProduct, removeProduct, singleProduct } from "../controllers/productControler.js"
import  productImagesUpload from "../middleware/multer.js"
import adminAuth from "../middleware/adminAuth.js"
const productRouter = express.Router()

productRouter.post('/add', adminAuth,productImagesUpload, addProduct)
productRouter.post('/remove', adminAuth,removeProduct)
productRouter.post('/single', singleProduct)
productRouter.get('/list', listProduct)

export default productRouter;