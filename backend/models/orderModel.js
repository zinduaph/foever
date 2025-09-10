import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
    userId :{type :String, required:true},
    items : {type : Array, required:true},
    amount : {type :Number, required:true},
    address : {type : Object, required:true},
    status : {type : String, default : "order placed"},
    paymentMethod : {type : String, default : "cash"},
    payment : {type : Boolean, required:true, default : false},
    date : {type : Number, required :true, default : Date.now}
})
const orderModel = mongoose.model("Order",orderSchema)
export default orderModel