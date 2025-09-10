import userModel from "../models/userModel.js";
import orderModel from "../models/orderModel.js";

// this is the order for cod 
export const placeOrder = async (req, res) => {
   const {userId,items,amount,address} = req.body;
   const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod: "COD",
      payment : false ,
      date : Date.now()
   }
  try {
    const newOrder = new orderModel(orderData);
   await newOrder.save();
   await userModel.findByIdAndUpdate(userId,{ cartData:{}})
   res.json({success:true,message:"order placed successfully"})
  } catch (error) {
   res.json({success:false,message:"order placement failed",error:error.message})
  }
}

// this the order for razorpay

export const placeOrderRazorpay = async () => {

}

// this the order for stripe payment

export const placeOrderStripe = async () => {

}

 // this the function where the admin sees all orders
 export const getAllOrders = async (req,res) => {

   try {
      const orders = await orderModel.find({})
      return res.json({success:true,orders})
   } catch (error) {
      return res.json({success:false,message:error.message})
   }
 }

 // this is the function where the admin can update the orders
 export const updateOrder = async (req,res) => {
   const {orderId,status} = req.body;
   
   try {
       await orderModel.findByIdAndUpdate(orderId,{status});
      return res.json({success:true,message:"order updated successfully"});
   } catch (error) {
      return res.json({success:false,message:error.message});
   }
 }

 // this the function where the user can see their orders
 export const getUserOrders = async (req,res) => {
   try {
      const {userId} = req.body
      const orders = await orderModel.find({userId})
      return res.json({success:true,orders})
   } catch (error) {
      return res.json({success:false,message:error.message})
   }
 }
