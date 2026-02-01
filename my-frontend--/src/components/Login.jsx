// import { useContext, useState } from "react";
// import axios from "axios";
// import { useNavigate, Link } from "react-router-dom";
// import AuthContext from "../context/AuthContext";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
  
//   // Import the new loginManual function
//   const { loginManual } = useContext(AuthContext);
//   const navigate = useNavigate();

//   async function login(e) {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/auth/login", 
//         { email, password }, 
//         { withCredentials: true } 
//       );

//       // === THE FIX ===
//       // Don't wait for the server. Trust the login response and update state immediately.
//       loginManual(res.data.role); 
      
//       // Navigate immediately
//       if (res.data.role === "admin") {
//         navigate("/admin");
//       } else {
//         navigate("/dashboard");
//       }

//     } catch (err) {
//       console.error(err);
//       alert("Login failed: " + (err.response?.data?.message || "Unknown Error"));
//     }
//   }

//   return (
// <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <div className="w-full max-w-sm p-8 bg-white border border-gray-200 rounded-lg shadow-md">
//         <h1 className="mb-6 text-3xl font-semibold text-center text-amazon_blue">Sign-In</h1>
        
//         <form onSubmit={login} className="space-y-4">
//           <div>
//             <label className="block mb-1 text-sm font-bold text-gray-700">Email</label>
//             <input 
//               className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
//               placeholder="Enter your email" 
//               onChange={(e) => setEmail(e.target.value)} 
//             />
//           </div>
          
//           <div>
//             <label className="block mb-1 text-sm font-bold text-gray-700">Password</label>
//             <input 
//               type="password" 
//               className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
//               placeholder="Enter your password" 
//               onChange={(e) => setPassword(e.target.value)} 
//             />
//           </div>

//           <button 
//             type="submit"
//             className="w-full py-2 text-sm text-black bg-primary_btn border border-yellow-600 rounded hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
//           >
//             Log In
//           </button>
//         </form>

//         <div className="mt-6 text-xs text-center text-gray-600">
//           <p>By continuing, you agree to the Conditions of Use and Privacy Notice.</p>
//         </div>

//         <div className="mt-6 text-center">
//           <div className="relative mb-4">
//             <div className="absolute inset-0 flex items-center">
//               <div className="w-full border-t border-gray-300"></div>
//             </div>
//             <div className="relative flex justify-center text-sm">
//               <span className="px-2 text-gray-500 bg-white">New to Amazon Clone?</span>
//             </div>
//           </div>
          
//           <Link to="/register">
//             <button className="w-full py-2 text-sm text-black bg-gray-200 border border-gray-300 rounded hover:bg-gray-300 focus:outline-none">
//               Create your Amazon account
//             </button>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default Login;



import { useContext, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loginManual } = useContext(AuthContext);
  const navigate = useNavigate();

  async function login(e) {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/auth/login", 
        { email, password }, 
        { withCredentials: true } 
      );
      loginManual(res.data.role); 
      if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      alert("Login failed: " + (err.response?.data?.message || "Unknown Error"));
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm p-8 bg-white border border-gray-200 rounded-lg shadow-md">
        <h1 className="mb-6 text-3xl font-semibold text-center text-amazon_blue">Sign-In</h1>
        
        <form onSubmit={login} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-bold text-gray-700">Email</label>
            <input 
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
              placeholder="Enter your email" 
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          
          <div>
            <label className="block mb-1 text-sm font-bold text-gray-700">Password</label>
            <input 
              type="password" 
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
              placeholder="Enter your password" 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>

          <button 
            type="submit"
            className="w-full py-2 text-sm text-black bg-primary_btn border border-yellow-600 rounded hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            Log In
          </button>
        </form>

        <div className="mt-6 text-xs text-center text-gray-600">
          <p>By continuing, you agree to the Conditions of Use and Privacy Notice.</p>
        </div>

        <div className="mt-6 text-center">
          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 text-gray-500 bg-white">New to Amazon Clone?</span>
            </div>
          </div>
          
          {/* === FIXED SECTION === */}
          {/* We removed the <button> tag and applied classes directly to Link */}
          <Link 
            to="/register"
            className="block w-full py-2 text-sm text-center text-black bg-gray-200 border border-gray-300 rounded hover:bg-gray-300 focus:outline-none"
          >
            Create your Amazon account
          </Link>
          {/* ===================== */}

        </div>
      </div>
    </div>
  );
}
export default Login;