import userModel from "../models/userModel.js"


// add cart
  export const addCart = async (req,res) => {

    try {
        const {userId,itemId,size} = req.body
        const userData = await userModel.findOne()
        let cartData = await userData.cartData

        if(cartData[itemId]) {
            if(cartData[itemId][size]) {
                 cartData[itemId][size] += 1
            } else {
                cartData[itemId][size] -1
            }
        }  else {
            cartData[itemId] = {}
            cartData[itemId][size] = 1
        }  
        
      await  userModel.findByIdAndUpdate(userId,{cartData})
      return res.json({success:true,message:"added to cart"})
    } catch (error) {
        res.json({success:false,message:error.message})
    }
  }
// update user cart
  export const updateCart = async (req,res) => {
    try {
      const {userId,itemId,size,quantity} = req.body
      const userData = await userModel.findById(userId)
      let cartData = await userData.cartData

      cartData[itemId][size] = quantity
      await userModel.findByIdAndUpdate(userId,{cartData})
      return res.json({success:true,message:"cart updated"})
    } catch (error) {
      res.json({success:false,message:error.message})
    }
  }
// get user cart
 export const getCart = async (req,res) => {
   try {
      const {userId} = req.body
      const userData = await userModel.findById(userId)
      let cartData = await userData.cartData

      return res.json({success:true,cartData})
   } catch (error) {
      res.json({success:false,message:error.message})
   }
 }

