
// import axios from "axios";
// import { useContext, useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import AuthContext from "../context/AuthContext";

// // Simple Icons
// const CartIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
//   </svg>
// );

// const SearchIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//   </svg>
// );

// function UserDashboard() {
//   const { getLoggedIn } = useContext(AuthContext);
//   const [products, setProducts] = useState([]);
//   const [cartCount, setCartCount] = useState(0);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [toast, setToast] = useState({ show: false, message: "", type: "" });
  
//   const navigate = useNavigate();

//   useEffect(() => {
//     async function initData() {
//       try {
//         const productRes = await axios.get("http://localhost:5000/products");
//         setProducts(productRes.data);

//         const cartRes = await axios.get("http://localhost:5000/cart", { withCredentials: true });
//         const count = cartRes.data.reduce((acc, item) => acc + item.quantity, 0);
//         setCartCount(count);
//       } catch (err) {
//         console.error("Initialization Error", err);
//       }
//     }
//     initData();
//   }, []);

//   async function addToCart(productId) {
//     try {
//       await axios.post(
//         "http://localhost:5000/cart/add", 
//         { productId, quantity: 1 }, 
//         { withCredentials: true }
//       );
      
//       setCartCount(prev => prev + 1);
//       showToast("Item added to cart", "success");
//     } catch (err) {
//       console.error(err);
//       showToast("Please login first", "error");
//     }
//   }

//   async function logout() {
//     await axios.get("http://localhost:5000/auth/logout", { withCredentials: true });
//     await getLoggedIn();
//   }

//   const showToast = (message, type) => {
//     setToast({ show: true, message, type });
//     setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
//   };

//   const categories = ["All", "Electronics", "Fashion", "Home", "Toys", "Books"];
  
//   const filteredProducts = products.filter(p => {
//     const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   // Helper to convert dummy dollar price to Rupee display
//   const getRupeePrice = (price) => Math.floor(price * 83);

//   return (
//     <div className="min-h-screen bg-gray-100 font-sans relative">
      
//       {/* TOAST MESSAGE */}
//       {toast.show && (
//         <div className={`fixed top-20 right-5 z-50 px-6 py-3 rounded shadow-lg text-white ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-600'}`}>
//           {toast.message}
//         </div>
//       )}

//       {/* NAVBAR */}
//       <nav className="bg-gray-900 text-white sticky top-0 z-40">
//         <div className="container mx-auto px-4 py-3 flex items-center gap-4">
//           <div className="text-2xl font-bold cursor-pointer" onClick={() => window.location.reload()}>
//             Amazon<span className="text-yellow-400">Clone</span>
//           </div>
          
//           <div className="hidden md:flex flex-col text-xs leading-tight mx-2">
//             <span className="text-gray-300">Deliver to</span>
//             <span className="font-bold">India</span>
//           </div>

//           <div className="flex-1 flex h-10 rounded overflow-hidden">
//             <select 
//               className="bg-gray-100 text-gray-700 text-xs px-2 border-r focus:outline-none"
//               value={selectedCategory}
//               onChange={(e) => setSelectedCategory(e.target.value)}
//             >
//               {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
//             </select>
//             <input 
//               type="text" 
//               placeholder="Search..." 
//               className="flex-1 px-4 text-black focus:outline-none"
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             <button className="bg-yellow-400 hover:bg-yellow-500 px-4 text-black">
//               <SearchIcon />
//             </button>
//           </div>

//           <div className="flex items-center gap-4 text-xs md:text-sm">
//              <div onClick={logout} className="cursor-pointer hover:underline">
//                 <p className="text-xs">Hello, Sign out</p>
//                 <p className="font-bold">Account</p>
//              </div>

//              <div className="cursor-pointer hover:underline">
//                 <p className="text-xs">Returns</p>
//                 <p className="font-bold">& Orders</p>
//              </div>

//              <div onClick={() => navigate('/cart')} className="relative cursor-pointer flex items-end">
//                 <div className="relative">
//                   <span className="absolute -top-1 -right-1 bg-yellow-400 text-black rounded-full h-5 w-5 flex items-center justify-center font-bold text-xs">
//                     {cartCount}
//                   </span>
//                   <CartIcon />
//                 </div>
//                 <span className="font-bold hidden md:inline ml-1">Cart</span>
//              </div>
//           </div>
//         </div>
        
//         <div className="bg-gray-800 text-white text-sm py-2 px-4 flex gap-4 overflow-x-auto">
//           {categories.map(cat => (
//              <span key={cat} onClick={() => setSelectedCategory(cat)} className={`cursor-pointer ${selectedCategory === cat ? 'text-yellow-400 font-bold' : ''}`}>
//                {cat}
//              </span>
//           ))}
//         </div>
//       </nav>

//       {/* HERO BANNER */}
//       <div className="relative max-w-[1500px] mx-auto">
//         <div className="absolute w-full h-32 bg-gradient-to-t from-gray-100 to-transparent bottom-0 z-10" />
//         <div className="h-[250px] bg-gradient-to-r from-gray-700 to-gray-600 flex items-center justify-center">
//             <div className="text-center text-white">
//                <h1 className="text-4xl font-bold mb-2">Great Indian Festival</h1>
//                <p className="text-xl">Big savings on every purchase</p>
//             </div>
//         </div>
//       </div>

//       {/* PRODUCT GRID */}
//       <div className="max-w-[1500px] mx-auto px-4 -mt-16 relative z-20 pb-10">
        
//         {products.length === 0 ? (
//           <div className="bg-white p-10 rounded text-center shadow">
//              <p className="text-gray-600">Loading products...</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {filteredProducts.map((product) => (
//               <div key={product._id} className="bg-white p-6 rounded shadow hover:shadow-lg transition-shadow flex flex-col justify-between h-full z-30 relative">
                
//                 <div className="absolute top-2 right-2 text-xs text-gray-400">{product.category}</div>

//                 <div className="h-48 flex items-center justify-center mb-4">
//                   <img 
//                     src={product.image} 
//                     alt={product.title} 
//                     className="h-full max-h-48 object-contain" 
//                   />
//                 </div>

//                 <div className="flex flex-col flex-grow">
//                   <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 hover:text-yellow-700 cursor-pointer">{product.title}</h3>
                  
//                   <div className="flex items-center mb-2">
//                     <span className="text-yellow-500 text-lg">★★★★☆</span>
//                     <span className="text-blue-600 text-xs ml-2">{product.rating}</span>
//                   </div>

//                   <div className="mt-auto">
//                     <div className="text-xs text-gray-500">M.R.P.: <span className="line-through">₹{getRupeePrice(product.price * 1.2).toLocaleString()}</span></div>
//                     <div className="flex items-start">
//                        <span className="text-2xl font-bold">₹{getRupeePrice(product.price).toLocaleString()}</span>
//                     </div>
//                     <div className="flex items-center gap-1 my-2">
//                        <span className="text-xs text-gray-500">Free Delivery by Amazon</span>
//                     </div>

//                     <button 
//                       onClick={() => addToCart(product._id)}
//                       className="w-full bg-yellow-400 hover:bg-yellow-500 rounded py-2 text-sm font-medium mt-2"
//                     >
//                       Add to Cart
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default UserDashboard;




import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

// Simple Icons
const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

function UserDashboard() {
  const { getLoggedIn } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  
  const navigate = useNavigate();

  useEffect(() => {
    async function initData() {
      try {
        const productRes = await axios.get("http://localhost:5000/products");
        setProducts(productRes.data);

        const cartRes = await axios.get("http://localhost:5000/cart", { withCredentials: true });
        const count = cartRes.data.reduce((acc, item) => acc + item.quantity, 0);
        setCartCount(count);
      } catch (err) {
        console.error("Initialization Error", err);
      }
    }
    initData();
  }, []);

async function addToCart(productId) {
    try {
      await axios.post(
        "http://localhost:5000/cart/add", 
        { productId, quantity: 1 }, 
        { withCredentials: true }
      );
      
      setCartCount(prev => prev + 1);
      showToast("Item added to cart", "success");
    } catch (err) {
      console.error(err);
      // Check if the server sent a specific error message
      const errorMsg = err.response?.data?.msg || err.response?.data?.error || "Error adding to cart";
      showToast(errorMsg, "error");
    }
  }

  async function logout() {
    await axios.get("http://localhost:5000/auth/logout", { withCredentials: true });
    await getLoggedIn();
  }

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  const categories = ["All", "Electronics", "Fashion", "Home", "Toys", "Books"];
  
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Helper to convert dummy dollar price to Rupee display
  const getRupeePrice = (price) => Math.floor(price * 83);

  return (
    <div className="min-h-screen bg-gray-100 font-sans relative">
      
      {/* TOAST MESSAGE */}
      {toast.show && (
        <div className={`fixed top-20 right-5 z-50 px-6 py-3 rounded shadow-lg text-white ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-600'}`}>
          {toast.message}
        </div>
      )}

      {/* NAVBAR */}
      <nav className="bg-gray-900 text-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <div className="text-2xl font-bold cursor-pointer" onClick={() => window.location.reload()}>
            Amazon<span className="text-yellow-400">Clone</span>
          </div>
          
          <div className="hidden md:flex flex-col text-xs leading-tight mx-2">
            <span className="text-gray-300">Deliver to</span>
            <span className="font-bold">India</span>
          </div>

          <div className="flex-1 flex h-10 rounded overflow-hidden">
            <select 
              className="bg-gray-100 text-gray-700 text-xs px-2 border-r focus:outline-none"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <input 
              type="text" 
              placeholder="Search..." 
              className="flex-1 px-4 text-black focus:outline-none"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="bg-yellow-400 hover:bg-yellow-500 px-4 text-black">
              <SearchIcon />
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs md:text-sm">
             <div onClick={logout} className="cursor-pointer hover:underline">
                <p className="text-xs">Sign out</p>
                {/* <p className="font-bold">Account</p> */}
             </div>

             {/* --- UPDATED: ORDERS LINK --- */}
             <div onClick={() => navigate('/orders')} className="cursor-pointer hover:underline">
                <p className="text-xs">Returns</p>
                <p className="font-bold">& Your Orders</p>
             </div>
             {/* ----------------------------- */}

             <div onClick={() => navigate('/cart')} className="relative cursor-pointer flex items-end">
                <div className="relative">
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-black rounded-full h-5 w-5 flex items-center justify-center font-bold text-xs">
                    {cartCount}
                  </span>
                  <CartIcon />
                </div>
                <span className="font-bold hidden md:inline ml-1">Cart</span>
             </div>
          </div>
        </div>
        
        <div className="bg-gray-800 text-white text-sm py-2 px-4 flex gap-4 overflow-x-auto">
          {categories.map(cat => (
             <span key={cat} onClick={() => setSelectedCategory(cat)} className={`cursor-pointer ${selectedCategory === cat ? 'text-yellow-400 font-bold' : ''}`}>
               {cat}
             </span>
          ))}
        </div>
      </nav>

      {/* HERO BANNER */}
      <div className="relative max-w-[1500px] mx-auto">
        <div className="absolute w-full h-32 bg-gradient-to-t from-gray-100 to-transparent bottom-0 z-10" />
        <div className="h-[250px] bg-gradient-to-r from-gray-700 to-gray-600 flex items-center justify-center">
            <div className="text-center text-white">
               <h1 className="text-4xl font-bold mb-2">Great Indian Festival</h1>
               <p className="text-xl">Big savings on every purchase</p>
            </div>
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div className="max-w-[1500px] mx-auto px-4 -mt-16 relative z-20 pb-10">
        
        {products.length === 0 ? (
          <div className="bg-white p-10 rounded text-center shadow">
             <p className="text-gray-600">Loading products...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product._id} className="bg-white p-6 rounded shadow hover:shadow-lg transition-shadow flex flex-col justify-between h-full z-30 relative">
                
                <div className="absolute top-2 right-2 text-xs text-gray-400">{product.category}</div>

                <div className="h-48 flex items-center justify-center mb-4">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="h-full max-h-48 object-contain" 
                  />
                </div>

                <div className="flex flex-col flex-grow">
                  <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 hover:text-yellow-700 cursor-pointer">{product.title}</h3>
                  
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-500 text-lg">★★★★☆</span>
                    <span className="text-blue-600 text-xs ml-2">{product.rating}</span>
                  </div>

                  <div className="mt-auto">
                    <div className="text-xs text-gray-500">M.R.P.: <span className="line-through">₹{getRupeePrice(product.price * 1.2).toLocaleString()}</span></div>
                    <div className="flex items-start">
                       <span className="text-2xl font-bold">₹{getRupeePrice(product.price).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 my-2">
                       <span className="text-xs text-gray-500">Free Delivery by Amazon</span>
                    </div>

                    <button 
                      onClick={() => addToCart(product._id)}
                      className="w-full bg-yellow-400 hover:bg-yellow-500 rounded py-2 text-sm font-medium mt-2"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;