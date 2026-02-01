import { useState } from "react";
import axios from "axios";
import { useNavigate,  Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // Default to user
  const navigate = useNavigate();

  async function register(e) {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/auth/register", {
          name, email, password, role 
      });
      alert("Registration Successful. Please Login.");
      navigate("/login");
    } catch (err) {
      alert("Error: " + err.response?.data?.message);
    }
  }

  return (
  <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm p-8 bg-white border border-gray-200 rounded-lg shadow-md">
        <h1 className="mb-6 text-3xl font-semibold text-center text-amazon_blue">Create Account</h1>
        
        <form onSubmit={register} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-bold text-gray-700">Your Name</label>
            <input 
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
              placeholder="First and last name" 
              onChange={(e) => setName(e.target.value)} 
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-bold text-gray-700">Email</label>
            <input 
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
              placeholder="Email" 
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          
          <div>
            <label className="block mb-1 text-sm font-bold text-gray-700">Password</label>
            <input 
              type="password" 
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
              placeholder="At least 6 characters" 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-bold text-gray-700">Register as:</label>
            <select 
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded focus:outline-none focus:border-yellow-500"
              value={role} 
              onChange={(e) => setRole(e.target.value)}
            >
                <option value="user">Customer</option>
                <option value="admin">Admin</option>
            </select>
          </div>

          <button 
            type="submit"
            className="w-full py-2 text-sm text-black bg-primary_btn border border-yellow-600 rounded hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account? <Link to="/login" className="text-blue-600 hover:underline hover:text-orange-700">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
export default Register;