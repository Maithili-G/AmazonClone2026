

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