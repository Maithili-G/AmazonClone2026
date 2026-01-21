import axios from "axios";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";


function AdminDashboard() {
  const { getLoggedIn } = useContext(AuthContext);

  async function logout() {
    await axios.get("http://localhost:5000/auth/logout", { withCredentials: true });
    await getLoggedIn();
  }

  return (
   
<div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-amazon_light text-white hidden md:block">
        <div className="p-6 text-2xl font-bold border-b border-gray-700">Admin Panel</div>
        <nav className="mt-6">
            <a href="#" className="block px-6 py-3 bg-gray-700 border-l-4 border-yellow-500">Dashboard</a>
            <a href="#" className="block px-6 py-3 hover:bg-gray-700">Manage Products</a>
            <a href="#" className="block px-6 py-3 hover:bg-gray-700">Manage Orders</a>
            <a href="#" className="block px-6 py-3 hover:bg-gray-700">Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <header className="flex items-center justify-between px-6 py-4 bg-white shadow">
            <h2 className="text-xl font-semibold text-gray-800">Dashboard Overview</h2>
            <button 
                onClick={logout} 
                className="px-4 py-2 text-sm text-white bg-red-600 rounded hover:bg-red-700"
            >
                Log Out
            </button>
        </header>

        <div className="p-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="p-6 bg-white rounded-lg shadow">
                    <h3 className="text-gray-500">Total Sales</h3>
                    <p className="text-3xl font-bold text-gray-800">$12,450</p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow">
                    <h3 className="text-gray-500">Active Orders</h3>
                    <p className="text-3xl font-bold text-gray-800">45</p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow">
                    <h3 className="text-gray-500">Products</h3>
                    <p className="text-3xl font-bold text-gray-800">120</p>
                </div>
            </div>
            
            <div className="mt-8 p-6 bg-white rounded-lg shadow">
                <h3 className="text-lg font-bold text-gray-700 mb-4">Recent Activity</h3>
                <div className="h-32 bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center text-red-500">
                    Chart Placeholder
                </div>
            </div>
        </div>
      </main>
    </div>
   
  );
}
export default AdminDashboard;