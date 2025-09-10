import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { backendUrl } from '../App';
function Orders({ token }) {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      if (!token) return;

      const response = await axios.post(
        backendUrl + "/api/order/all-orders",
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        setOrders(response.data.orders.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while fetching orders.");
    }
  };
     const updateStatus = async (orderId, event) => {
      try {
        const response = await axios.post(
          backendUrl + "/api/order/order-update",
          { orderId, status: event.target.value },
          { headers: { token } }
        );

        if (response.data.success) {
          toast.success("Order status updated successfully.");
         await fetchOrders();
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        toast.error("An error occurred while updating order status.");
      }
     }
  useEffect(() => {
    fetchOrders();
      console.log("Orders token:", token);
  }, [token]);

  return (
    <div>
      <h3>Orders Page</h3>
      <div>
        {
          orders.map((order, index) => (
            <div key={index}>
              <div className='grid grid-col-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr] gap-3 items-start border-2 border-gray-300 md:p-8 my-3 text-xs sm:text-sm text-gray-700'>
                <i></i>
                {
                  order.items.map((item, itemIndex) => (
                    <p className='py-0.5' key={itemIndex}>
                      {item.name} x {item.quantity} <span>{item.size}</span>
                    </p>
                  ))
                }
              
              <p className='mt-2 mb-3'>{order.address.firstName + " " + order.address.lastName}</p>
              <div>
                <p>{order.address.street},</p>
                <p>{order.address.city + ", " + order.address.county + ", " + order.address.area}</p>
              </div>
              <p>{order.address.phone}</p>
              <div>
                <p className='text-sm sm:text-[15px]'>Items: {order.items.length}</p>
                <p>Payment: {order.payment ? "Done" : "Pending"}</p>
                <p className='mt-3'>Method: {order.paymentMethod}</p>
                <p>Date: {new Date(order.date).toLocaleDateString()}</p>
              </div>
              <p className='text-sm sm:text-[15px]'>Currency: {order.amount}</p>
               <select onChange={(event) => updateStatus(order._id, event)} value={order.status} className='p-2 font-semibold'>
                <option value={'order placed'}>Order placed</option>
                <option value={'packing'}>Packing</option>
              <option value={'shipped'}>Shipped</option>
              <option value={'out for delivery'}>Out for delivery</option>
              <option value={'delivered'}>Delivered</option>
               </select>
            </div>
            </div>
          ))
        }
        
      </div>
    </div>
  );
}


export default Orders;
