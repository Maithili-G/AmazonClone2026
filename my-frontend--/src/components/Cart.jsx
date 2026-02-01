

// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function Cart() {
//   const [cart, setCart] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     getCart();
//   }, []);

//   // Fetch Cart
//   async function getCart() {
//     try {
//       const res = await axios.get("http://localhost:5000/cart", { withCredentials: true });
//       setCart(res.data);
//       setLoading(false);
//     } catch (err) {
//       console.error("Cart Error:", err);
//       setLoading(false);
//       // Redirect if session expired
//       if (err.response && err.response.status === 401) {
//         navigate('/login');
//       }
//     }
//   }

//   // Update Quantity (+1 or -1)
//   async function updateQuantity(productId, change) {
//     // Optimistic UI Update (makes it feel instant)
//     const newCart = cart.map(item => {
//       if (item.product._id === productId) {
//         return { ...item, quantity: item.quantity + change };
//       }
//       return item;
//     }).filter(item => item.quantity > 0); // Remove if qty goes to 0
//     setCart(newCart);

//     try {
//       // Reuse your existing /add route! Passing -1 decreases quantity.
//       await axios.post("http://localhost:5000/cart/add", 
//         { productId, quantity: change }, 
//         { withCredentials: true }
//       );
//       // Background refresh to ensure sync
//       getCart();
//     } catch (err) {
//       alert("Error updating quantity");
//     }
//   }

//   // Remove Item
//   async function removeItem(productId) {
//     try {
//       await axios.post("http://localhost:5000/cart/remove", 
//         { productId }, 
//         { withCredentials: true }
//       );
//       getCart(); // Refresh data
//     } catch (err) {
//       alert("Failed to remove item");
//     }
//   }

//   // Place Order
//   async function placeOrder() {
//     try {
//       const res = await axios.post("http://localhost:5000/orders/place", {}, { withCredentials: true });
//       alert(`Order Placed Successfully! ID: ${res.data.orderId}`);
//       setCart([]);
//       navigate('/dashboard');
//     } catch (err) {
//       alert("Failed to place order");
//     }
//   }

//   // Loading & Empty States
//   if (loading) return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
//     </div>
//   );

//   if (!cart || cart.length === 0) return (
//     <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center justify-center font-sans">
//       <div className="bg-white p-10 rounded-lg shadow-md text-center max-w-md w-full">
//         <h2 className="text-2xl font-bold mb-4 text-gray-800">Your Amazon Cart is empty</h2>
//         <p className="text-gray-600 mb-6">Check your Saved for Later items or continue shopping.</p>
//         <button 
//           onClick={() => navigate('/dashboard')}
//           className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium py-2 rounded shadow-sm transition"
//         >
//           Continue Shopping
//         </button>
//       </div>
//     </div>
//   );

//   // Calculations
//   const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
//   const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans">
//       <div className="container mx-auto max-w-6xl">
        
//         <div className="flex flex-col lg:flex-row gap-6">
          
//           {/* LEFT COLUMN: Cart Items */}
//           <div className="flex-1 bg-white p-6 shadow-sm rounded-sm">
//             <div className="flex justify-between items-end border-b pb-2 mb-4">
//               <h1 className="text-3xl font-medium text-gray-800">Shopping Cart</h1>
//               <p className="text-sm text-gray-500 hidden sm:block">Price</p>
//             </div>

//             {cart.map((item) => (
//               <div key={item._id || item.product._id} className="flex flex-col sm:flex-row gap-4 border-b py-6 last:border-0 relative">
                
//                 {/* Product Image */}
//                 <div className="flex-shrink-0">
//                   <img 
//                     src={item.product.image} 
//                     alt={item.product.title} 
//                     className="w-32 h-32 object-contain"
//                   />
//                 </div>

//                 {/* Product Details */}
//                 <div className="flex-1">
//                   <div className="flex justify-between">
//                     <h3 className="font-medium text-lg text-gray-900 line-clamp-2 leading-tight max-w-lg cursor-pointer hover:text-yellow-700 hover:underline">
//                       {item.product.title}
//                     </h3>
//                     <p className="font-bold text-xl text-gray-900 sm:hidden">${item.product.price}</p>
//                   </div>

//                   <p className="text-green-700 text-sm mt-1">In Stock</p>
//                   <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
//                      <img src="https://m.media-amazon.com/images/G/01/marketing/prime/Prime_Mark_Logo._CB485931327_.svg" alt="Prime" className="h-4" />
//                      <span>FREE Delivery</span>
//                   </div>
                  
//                   <div className="flex items-center gap-2 mt-2 text-sm text-gray-700">
//                     <input type="checkbox" id={`gift-${item.product._id}`} />
//                     <label htmlFor={`gift-${item.product._id}`}>This is a gift <span className="text-teal-700 hover:underline cursor-pointer">Learn more</span></label>
//                   </div>

//                   {/* Controls */}
//                   <div className="flex items-center gap-4 mt-4 flex-wrap">
//                     {/* Quantity Custom Control */}
//                     <div className="flex items-center border rounded shadow-sm bg-gray-50">
//                       <button 
//                         onClick={() => updateQuantity(item.product._id, -1)}
//                         className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-l text-gray-700"
//                         disabled={item.quantity <= 1}
//                       >
//                         -
//                       </button>
//                       <span className="px-4 font-medium text-gray-800 bg-white border-x h-full flex items-center">
//                         {item.quantity}
//                       </span>
//                       <button 
//                         onClick={() => updateQuantity(item.product._id, 1)}
//                         className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-r text-gray-700"
//                       >
//                         +
//                       </button>
//                     </div>

//                     <div className="w-px h-4 bg-gray-300 hidden sm:block"></div>
                    
//                     <button 
//                       onClick={() => removeItem(item.product._id)}
//                       className="text-sm text-teal-700 hover:underline hover:text-red-700"
//                     >
//                       Delete
//                     </button>
                    
//                     <div className="w-px h-4 bg-gray-300 hidden sm:block"></div>
                    
//                     <button className="text-sm text-teal-700 hover:underline">
//                       Save for later
//                     </button>
//                   </div>
//                 </div>

//                 {/* Price (Right Side on Desktop) */}
//                 <div className="hidden sm:block text-right">
//                    <p className="font-bold text-lg">${item.product.price}</p>
//                 </div>
//               </div>
//             ))}

//             <div className="text-right mt-4 pt-4">
//                <h3 className="text-xl">
//                  Subtotal ({totalItems} items): <span className="font-bold">${subtotal.toFixed(2)}</span>
//                </h3>
//             </div>
//           </div>

//           {/* RIGHT COLUMN: Sticky Summary Box */}
//           <div className="w-full lg:w-80 h-fit">
//              <div className="bg-white p-6 shadow-sm rounded-sm sticky top-6">
                
//                 {/* Free Delivery Progress Bar Simulation */}
//                 {subtotal < 500 && (
//                   <div className="mb-4 text-xs text-green-700">
//                      Add <span className="font-bold">${(500 - subtotal).toFixed(2)}</span> to get FREE Delivery.
//                   </div>
//                 )}

//                 <h3 className="text-xl mb-4">
//                    Subtotal ({totalItems} items): <span className="font-bold">${subtotal.toFixed(2)}</span>
//                 </h3>

//                 <div className="flex items-center gap-2 mb-4">
//                    <input type="checkbox" id="gift-order" className="w-4 h-4 text-yellow-600 rounded" />
//                    <label htmlFor="gift-order" className="text-sm text-gray-900">This order contains a gift</label>
//                 </div>

//                 <button 
//                   onClick={placeOrder}
//                   className="w-full bg-yellow-400 hover:bg-yellow-500 border border-yellow-500 rounded-md py-2 shadow-sm text-sm font-medium focus:ring-2 focus:ring-yellow-500 transition-colors mb-4"
//                 >
//                   Proceed to Checkout
//                 </button>

//                 {/* Secure Transaction Mockup */}
//                 <div className="bg-gray-50 border rounded p-3 text-xs text-gray-600 mb-4">
//                    <p className="font-bold mb-1">Secure Transaction</p>
//                    <p>Your transaction is secured with 256-bit SSL encryption.</p>
//                 </div>

//                 {/* GST Breakdown */}
//                 <div className="border-t pt-4 text-sm text-gray-600 space-y-1">
//                    <div className="flex justify-between">
//                       <span>Base Price:</span>
//                       <span>${subtotal.toFixed(2)}</span>
//                    </div>
//                    <div className="flex justify-between">
//                       <span>GST (18%):</span>
//                       <span>${(subtotal * 0.18).toFixed(2)}</span>
//                    </div>
//                    <div className="flex justify-between font-bold text-gray-900 border-t mt-2 pt-2 text-lg">
//                       <span>Order Total:</span>
//                       <span>${(subtotal * 1.18).toFixed(2)}</span>
//                    </div>
//                 </div>
//              </div>
             
//              {/* Suggested Add-on (Visual Only) */}
//              <div className="bg-white mt-4 p-4 shadow-sm rounded-sm border">
//                 <h4 className="font-bold text-sm mb-2">Customers who bought items in your cart also bought:</h4>
//                 <div className="flex gap-2">
//                    <div className="w-16 h-16 bg-gray-200 rounded animate-pulse"></div>
//                    <div className="text-xs">
//                       <p className="text-teal-700 line-clamp-2">Amazon Basics AA Batteries</p>
//                       <p className="font-bold text-red-700">$12.99</p>
//                       <button className="text-xs bg-yellow-400 px-2 py-0.5 rounded mt-1">Add</button>
//                    </div>
//                 </div>
//              </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// export default Cart;



import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getCart();
  }, []);

  async function getCart() {
    try {
      const res = await axios.get("http://localhost:5000/cart", { withCredentials: true });
      setCart(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Cart Error:", err);
      setLoading(false);
      if (err.response && err.response.status === 401) {
        navigate('/login');
      }
    }
  }

  // Update Quantity
  async function updateQuantity(productId, change) {
    const newCart = cart.map(item => {
      if (item.product._id === productId) {
        return { ...item, quantity: item.quantity + change };
      }
      return item;
    }).filter(item => item.quantity > 0);
    setCart(newCart);

    try {
      await axios.post("http://localhost:5000/cart/add", 
        { productId, quantity: change }, 
        { withCredentials: true }
      );
      getCart();
    } catch (err) {
      alert("Error updating quantity");
    }
  }

  // Remove Item
  async function removeItem(productId) {
    try {
      await axios.post("http://localhost:5000/cart/remove", 
        { productId }, 
        { withCredentials: true }
      );
      getCart();
    } catch (err) {
      alert("Failed to remove item");
    }
  }

  async function placeOrder() {
    try {
      const res = await axios.post("http://localhost:5000/orders/place", {}, { withCredentials: true });
      alert(`Order Placed Successfully! ID: ${res.data.orderId}`);
      setCart([]);
      navigate('/dashboard');
    } catch (err) {
      alert("Failed to place order");
    }
  }

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  if (!cart || cart.length === 0) return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center justify-center font-sans">
      <div className="bg-white p-10 rounded shadow text-center max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4">Your Cart is empty</h2>
        <button 
          onClick={() => navigate('/dashboard')}
          className="w-full bg-yellow-400 hover:bg-yellow-500 font-medium py-2 rounded"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );

  // Helper for Rupee display (multiply by 83 to match dashboard)
  const getRupeePrice = (price) => Math.floor(price * 83);

  const subtotal = cart.reduce((acc, item) => acc + (getRupeePrice(item.product.price) * item.quantity), 0);
  const gst = subtotal * 0.18; 
  const total = subtotal + gst;
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans">
      <div className="container mx-auto max-w-6xl">
        
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* LEFT: Items */}
          <div className="flex-1 bg-white p-6 shadow-sm rounded-sm">
            <h1 className="text-2xl font-medium text-gray-800 border-b pb-4 mb-4">Shopping Cart</h1>

            {cart.map((item) => (
              <div key={item._id || item.product._id} className="flex gap-4 border-b py-6 last:border-0">
                
                <img 
                  src={item.product.image} 
                  alt={item.product.title} 
                  className="w-24 h-24 object-contain"
                />

                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-medium text-lg text-gray-900 line-clamp-2">
                      {item.product.title}
                    </h3>
                    <p className="font-bold text-lg text-gray-900">₹{getRupeePrice(item.product.price).toLocaleString()}</p>
                  </div>

                  <p className="text-green-700 text-sm mt-1">In Stock</p>
                  <p className="text-gray-500 text-xs mt-1">Free Delivery</p>

                  <div className="flex items-center gap-4 mt-4">
                    {/* Quantity Control */}
                    <div className="flex items-center border rounded shadow-sm bg-gray-50">
                      <button 
                        onClick={() => updateQuantity(item.product._id, -1)}
                        className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-l"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="px-4 font-medium bg-white border-x h-full flex items-center">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.product._id, 1)}
                        className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-r"
                      >
                        +
                      </button>
                    </div>

                    <div className="w-px h-4 bg-gray-300"></div>
                    
                    <button 
                      onClick={() => removeItem(item.product._id)}
                      className="text-sm text-blue-700 hover:underline hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Summary */}
          <div className="w-full lg:w-80 h-fit">
             <div className="bg-white p-6 shadow-sm rounded-sm sticky top-6">
                
                {subtotal < 1000 && (
                  <div className="mb-4 text-xs text-green-700">
                     Add <span className="font-bold">₹{(1000 - subtotal).toFixed(0)}</span> for FREE Delivery.
                  </div>
                )}

                <h3 className="text-xl mb-4">
                   Subtotal ({totalItems} items): <span className="font-bold">₹{subtotal.toLocaleString()}</span>
                </h3>

                <button 
                  onClick={placeOrder}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 rounded py-2 shadow-sm text-sm font-medium mb-4"
                >
                  Place Order
                </button>

                <div className="border-t pt-4 text-sm text-gray-600 space-y-2">
                   <div className="flex justify-between">
                      <span>Total Amount:</span>
                      <span>₹{subtotal.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between">
                      <span>GST (18%):</span>
                      <span>₹{gst.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between font-bold text-gray-900 border-t pt-2 text-lg">
                      <span>Grand Total:</span>
                      <span>₹{total.toLocaleString()}</span>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;