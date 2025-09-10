import express from "express";
import { getAllOrders, getUserOrders, placeOrder, placeOrderRazorpay, placeOrderStripe, updateOrder } from "../controllers/orderControler.js";
import adminAuth from "../middleware/adminAuth.js";
import authUser from "../middleware/auth.js";

const orderRoute = express.Router();
// Admin features
orderRoute.post('/all-orders', adminAuth,getAllOrders);
orderRoute.post('/update-order', adminAuth, updateOrder);

// User features
orderRoute.post('/my-orders', authUser, getUserOrders);

// payment features
orderRoute.post('/razorpay', authUser, placeOrderRazorpay);
orderRoute.post('/stripe', authUser, placeOrderStripe);
orderRoute.post('/order', authUser, placeOrder);

export default orderRoute;