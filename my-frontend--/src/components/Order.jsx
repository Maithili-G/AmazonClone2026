// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function Orders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     async function fetchOrders() {
//       try {
//         const res = await axios.get("http://localhost:5000/orders", { withCredentials: true });
//         setOrders(res.data);
//         setLoading(false);
//       } catch (err) {
//         console.error(err);
//         setLoading(false);
//         if (err.response && err.response.status === 401) {
//           navigate('/login');
//         }
//       }
//     }
//     fetchOrders();
//   }, []);

//   // Helper to match the dashboard currency conversion
//   const getRupeePrice = (price) => Math.floor(price * 83);

//   if (loading) return (
//     <div className="flex justify-center items-center min-h-screen bg-white">
//       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-white font-sans">
      
//       {/* Simple Navbar for Context */}
//       <div className="bg-gray-900 text-white p-4 flex items-center justify-between sticky top-0 z-50">
//          <div className="text-2xl font-bold cursor-pointer" onClick={() => navigate('/dashboard')}>
//             Amazon<span className="text-yellow-400">Clone</span>
//          </div>
//          <button onClick={() => navigate('/dashboard')} className="text-sm hover:underline">
//             Back to Dashboard
//          </button>
//       </div>

//       <div className="container mx-auto max-w-5xl p-4 md:p-8">
        
//         {/* Breadcrumb & Title */}
//         <div className="mb-6">
//            <span className="text-sm text-blue-600 hover:underline cursor-pointer" onClick={() => navigate('/dashboard')}>Your Account</span>
//            <span className="text-sm text-gray-500 mx-2">›</span>
//            <span className="text-sm text-orange-700 font-bold">Your Orders</span>
//         </div>

//         <h1 className="text-3xl font-medium text-gray-800 mb-6">Your Orders</h1>

//         {/* Orders List */}
//         {orders.length === 0 ? (
//           <div className="border rounded p-8 text-center bg-gray-50">
//             <h2 className="text-xl font-bold text-gray-700">You haven't placed any orders yet.</h2>
//             <button 
//                onClick={() => navigate('/dashboard')}
//                className="mt-4 bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded shadow-sm font-medium"
//             >
//                Start Shopping
//             </button>
//           </div>
//         ) : (
//           <div className="space-y-6">
//             {orders.map((order) => (
//               <div key={order._id} className="border border-gray-300 rounded overflow-hidden">
                
//                 {/* Order Header (Gray Bar) */}
//                 <div className="bg-gray-100 p-4 flex flex-col md:flex-row justify-between text-sm text-gray-600 gap-4">
//                    <div className="flex gap-8">
//                       <div className="flex flex-col">
//                          <span className="uppercase text-xs font-bold">Order Placed</span>
//                          <span className="text-gray-900">
//                            {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
//                          </span>
//                       </div>
//                       <div className="flex flex-col">
//                          <span className="uppercase text-xs font-bold">Total</span>
//                          <span className="text-gray-900 font-bold">₹{getRupeePrice(order.total).toLocaleString()}</span>
//                       </div>
//                       <div className="flex flex-col hidden sm:flex">
//                          <span className="uppercase text-xs font-bold">Ship To</span>
//                          <span className="text-blue-600 hover:underline cursor-pointer">Prathamesh (Default)</span>
//                       </div>
//                    </div>
                   
//                    <div className="flex flex-col items-end">
//                       <span className="uppercase text-xs font-bold">Order # {order.orderId}</span>
//                       <div className="flex gap-2 text-blue-600 hover:underline cursor-pointer">
//                          <span>View order details</span>
//                          <span>|</span>
//                          <span>Invoice</span>
//                       </div>
//                    </div>
//                 </div>

//                 {/* Order Body */}
//                 <div className="p-6 bg-white">
//                    <h3 className="font-bold text-lg mb-2 text-gray-900">
//                      {order.status === 'Processing' ? 'Arriving Thursday' : 'Delivered'}
//                    </h3>
//                    {order.status === 'Processing' && (
//                      <p className="text-green-700 text-sm mb-4">Not yet dispatched</p>
//                    )}

//                    {/* Products in this order */}
//                    {order.products.map((item, index) => (
//                      <div key={index} className="flex gap-6 mb-6 last:mb-0">
//                         <img 
//                           src={item.product.image} 
//                           alt={item.product.title} 
//                           className="w-24 h-24 object-contain"
//                         />
//                         <div className="flex-1">
//                            <h4 className="text-blue-600 font-medium hover:underline cursor-pointer line-clamp-2">
//                               {item.product.title}
//                            </h4>
//                            <p className="text-xs text-gray-500 mt-1">Sold by: Amazon Retail India Pvt. Ltd.</p>
//                            <p className="text-sm font-bold mt-1">₹{getRupeePrice(item.product.price).toLocaleString()}</p>
                           
//                            <div className="flex gap-3 mt-3">
//                               <button className="bg-yellow-400 hover:bg-yellow-500 border border-yellow-500 rounded px-4 py-1 text-sm shadow-sm">
//                                 Buy it again
//                               </button>
//                               <button className="border border-gray-300 hover:bg-gray-50 rounded px-4 py-1 text-sm shadow-sm">
//                                 View your item
//                               </button>
//                            </div>
//                         </div>
//                      </div>
//                    ))}
//                 </div>
                
//                 {/* Footer of Card */}
//                 <div className="bg-white border-t p-4 text-sm text-blue-600 hover:underline cursor-pointer font-medium">
//                    Archive Order
//                 </div>

//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Orders;



import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await axios.get("http://localhost:5000/orders", { withCredentials: true });
        setOrders(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
        if (err.response && err.response.status === 401) {
          navigate('/login');
        }
      }
    }
    fetchOrders();
  }, []);


  const getRupeePrice = (price) => Math.floor(price * 83);


  if (loading) return (
    <div className="flex justify-center items-center min-h-screen bg-white">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans">
      
      {/* Navbar */}
      <div className="bg-gray-900 text-white p-4 flex items-center justify-between sticky top-0 z-50 shadow-md">
         <div className="text-2xl font-bold cursor-pointer" onClick={() => navigate('/dashboard')}>
            Amazon<span className="text-yellow-400">Clone</span>
         </div>
         <button onClick={() => navigate('/dashboard')} className="text-sm hover:underline text-gray-300">
            Back to Dashboard
         </button>
      </div>

      <div className="container mx-auto max-w-5xl p-4 md:p-8">
        
        {/* Breadcrumb & Title */}
        <div className="mb-4">
           <span className="text-sm text-blue-600 hover:underline cursor-pointer" onClick={() => navigate('/dashboard')}>Your Account</span>
           <span className="text-sm text-gray-500 mx-2">›</span>
           <span className="text-sm text-orange-700 font-bold">Your Orders</span>
        </div>

        <div className="flex justify-between items-end mb-6 border-b pb-2">
            <h1 className="text-3xl font-medium text-gray-800">Your Orders</h1>
            <div className="text-sm text-gray-600">
                <span className="font-bold">{orders.length}</span> orders placed
            </div>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="border border-gray-200 rounded p-12 text-center bg-gray-50">
            <h2 className="text-xl font-bold text-gray-700 mb-2">You haven't placed any orders yet.</h2>
            <p className="text-gray-500 mb-6">Looks like you haven't ordered anything from us yet.</p>
            
            <button 
               onClick={() => navigate('/dashboard')}
               className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-2 rounded shadow-sm font-medium transition-colors"
            >
               Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div key={order._id} className="border border-gray-300 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                
                {/* Order Header (Gray Bar) */}
                <div className="bg-gray-100 p-4 flex flex-col md:flex-row justify-between text-sm text-gray-600 gap-4">
                   <div className="flex gap-8">
                      <div className="flex flex-col">
                         <span className="uppercase text-xs font-bold text-gray-500">Order Placed</span>
                         <span className="text-gray-900">
                           {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                         </span>
                      </div>
                      <div className="flex flex-col">
                         <span className="uppercase text-xs font-bold text-gray-500">Total</span>
                         <span className="text-gray-900 font-bold">₹{getRupeePrice(order.total).toLocaleString()}</span>
                      </div>
                      <div className="flex flex-col hidden sm:flex">
                         <span className="uppercase text-xs font-bold text-gray-500">Ship To</span>
                         {/* DYNAMIC USER NAME */}
                         <span className="text-blue-600 hover:underline cursor-pointer relative group">
                            {order.userId ? order.userId.name : "User"}
                            <div className="absolute hidden group-hover:block bg-white border p-2 shadow-lg rounded text-xs text-gray-800 top-full left-0 w-max z-10">
                                {order.userId ? order.userId.email : ""}
                            </div>
                         </span>
                      </div>
                   </div>
                   
                   <div className="flex flex-col items-end">
                      <span className="uppercase text-xs font-bold text-gray-500">Order # {order.orderId}</span>
                      <div className="flex gap-2 text-blue-600 hover:underline cursor-pointer text-xs mt-1">
                         <span>View order details</span>
                         <span className="text-gray-400">|</span>
                         <span>Invoice</span>
                      </div>
                   </div>
                </div>

                {/* Order Body */}
                <div className="p-6 bg-white">
                   <h3 className="font-bold text-lg mb-2 text-gray-900 flex items-center gap-2">
                     {order.status === 'Processing' ? 'Arriving Thursday' : 'Delivered'}
                   </h3>
                   {order.status === 'Processing' && (
                     <p className="text-green-700 text-sm mb-4 font-medium">Not yet dispatched</p>
                   )}

                   {/* Products in this order */}
                   {order.products.map((item, index) => (
                     <div key={index} className="flex gap-6 mb-6 last:mb-0 border-b last:border-0 pb-6 last:pb-0">
                        {/* IMAGE FIX: Fallback if image is missing */}
                        <div className="w-24 h-24 flex-shrink-0 flex items-center justify-center bg-gray-50 border rounded p-1">
                            <img 
                            src={item.product.image || "https://via.placeholder.com/150?text=No+Image"} 
                            alt={item.product.title} 
                            className="max-w-full max-h-full object-contain"
                            onError={(e) => { e.target.src = "https://via.placeholder.com/150?text=No+Image" }} 
                            />
                        </div>
                        
                        <div className="flex-1">
                           <h4 className="text-blue-600 font-medium hover:underline cursor-pointer line-clamp-2 text-base">
                              {item.product.title}
                           </h4>
                           <p className="text-xs text-gray-500 mt-1">Sold by: Amazon Retail India Pvt. Ltd.</p>
                           <p className="text-sm font-bold mt-2 text-gray-900">₹{getRupeePrice(item.product.price).toLocaleString()}</p>
                           <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                           
                           <div className="flex gap-3 mt-4">
                              <button className="bg-yellow-400 hover:bg-yellow-500 border border-yellow-500 rounded-md px-4 py-1.5 text-sm shadow-sm transition-colors font-medium">
                                Buy it again
                              </button>
                              <button className="border border-gray-300 hover:bg-gray-50 rounded-md px-4 py-1.5 text-sm shadow-sm transition-colors">
                                View your item
                              </button>
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
                
                {/* Footer of Card */}
                <div className="bg-gray-50 border-t p-3 px-6 text-sm text-blue-600 hover:underline cursor-pointer font-medium">
                   Archive Order
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;