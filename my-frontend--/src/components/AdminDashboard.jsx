

import axios from "axios";
import { useContext, useState, useEffect } from "react";
import AuthContext from "../context/AuthContext";

function AdminDashboard() {
  const { getLoggedIn } = useContext(AuthContext);
  
  // State for View Switching
  const [activeTab, setActiveTab] = useState("dashboard"); // 'dashboard' or 'products'

  // State for Products CRUD
  const [products, setProducts] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // If null, we are adding. If set, we are editing.
  
  // Form State
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "Electronics",
    description: "",
    image: ""
  });

  // Fetch Products on Load
  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await axios.get("http://localhost:5000/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  // Handle Logout
  async function logout() {
    await axios.get("http://localhost:5000/auth/logout", { withCredentials: true });
    await getLoggedIn();
  }

  // Handle Form Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Open Form for Add
  const openAddForm = () => {
    setEditingProduct(null);
    setFormData({ title: "", price: "", category: "Electronics", description: "", image: "" });
    setIsFormOpen(true);
  };

  // Open Form for Edit
  const openEditForm = (product) => {
    setEditingProduct(product);
    setFormData({ 
      title: product.title, 
      price: product.price, 
      category: product.category, 
      description: product.description, 
      image: product.image 
    });
    setIsFormOpen(true);
  };

  // Submit Form (Add or Edit)
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editingProduct) {
        // UPDATE
        await axios.put(`http://localhost:5000/products/${editingProduct._id}`, formData, { withCredentials: true });
        alert("Product Updated!");
      } else {
        // CREATE
        await axios.post("http://localhost:5000/products", formData, { withCredentials: true });
        alert("Product Added!");
      }
      setIsFormOpen(false);
      fetchProducts(); // Refresh list
    } catch (err) {
      alert("Error saving product");
      console.error(err);
    }
  }

  // Delete Product
  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:5000/products/${id}`, { withCredentials: true });
      fetchProducts(); // Refresh list
    } catch (err) {
      alert("Error deleting product");
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white hidden md:flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-gray-700 flex items-center gap-2">
            Amazon<span className="text-yellow-400">Admin</span>
        </div>
        <nav className="mt-6 flex-1">
            <button 
              onClick={() => setActiveTab("dashboard")}
              className={`w-full text-left px-6 py-3 hover:bg-gray-800 transition-colors ${activeTab === 'dashboard' ? 'bg-gray-800 border-l-4 border-yellow-500' : ''}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab("products")}
              className={`w-full text-left px-6 py-3 hover:bg-gray-800 transition-colors ${activeTab === 'products' ? 'bg-gray-800 border-l-4 border-yellow-500' : ''}`}
            >
              Manage Products
            </button>
            {/* <button className="w-full text-left px-6 py-3 hover:bg-gray-800 text-gray-400 cursor-not-allowed">
              Manage Orders (Soon)
            </button> */}
        </nav>
        <div className="p-4">
             <button onClick={logout} className="w-full py-2 text-sm bg-red-600 rounded hover:bg-red-700 transition">Sign Out</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
                {activeTab === 'dashboard' ? 'Overview' : 'Product Management'}
            </h2>
            <div className="text-sm text-gray-500">Welcome, Admin</div>
        </header>

        <div className="p-6 flex-1 overflow-auto">
            
            {/* === VIEW: DASHBOARD OVERVIEW === */}
            {activeTab === 'dashboard' && (
                <>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-8">
                        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                            <h3 className="text-gray-500 text-sm font-medium uppercase">Total Products</h3>
                            <p className="text-3xl font-bold text-gray-800 mt-2">{products.length}</p>
                        </div>
                        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                            <h3 className="text-gray-500 text-sm font-medium uppercase">Total Revenue</h3>
                            <p className="text-3xl font-bold text-green-600 mt-2">₹4,25,000</p>
                        </div>
                        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                            <h3 className="text-gray-500 text-sm font-medium uppercase">Pending Orders</h3>
                            <p className="text-3xl font-bold text-orange-500 mt-2">18</p>
                        </div>
                    </div>
                </>
            )}

            {/* === VIEW: MANAGE PRODUCTS === */}
            {activeTab === 'products' && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                        <h3 className="font-bold text-gray-700">Product List</h3>
                        <button 
                          onClick={openAddForm} 
                          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded text-sm font-medium"
                        >
                          + Add New Product
                        </button>
                    </div>

                    {/* PRODUCT FORM (Modal-ish) */}
                    {isFormOpen && (
                        <div className="p-4 bg-blue-50 border-b border-blue-100">
                            <h4 className="font-bold mb-4">{editingProduct ? "Edit Product" : "Add New Product"}</h4>
                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input 
                                    name="title" placeholder="Product Title" value={formData.title} onChange={handleChange} required 
                                    className="p-2 border rounded"
                                />
                                <input 
                                    name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} required 
                                    className="p-2 border rounded"
                                />
                                <select 
                                    name="category" value={formData.category} onChange={handleChange} 
                                    className="p-2 border rounded"
                                >
                                    <option>Electronics</option>
                                    <option>Fashion</option>
                                    <option>Home</option>
                                    <option>Books</option>
                                    <option>Toys</option>
                                    <option>Beauty</option>
                                    <option>Sports</option>
                                </select>
                                <input 
                                    name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} 
                                    className="p-2 border rounded"
                                />
                                <textarea 
                                    name="description" placeholder="Description" value={formData.description} onChange={handleChange}
                                    className="p-2 border rounded md:col-span-2"
                                />
                                <div className="md:col-span-2 flex gap-2">
                                    <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Save</button>
                                    <button type="button" onClick={() => setIsFormOpen(false)} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancel</button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* PRODUCT TABLE */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3">Image</th>
                                    <th className="px-6 py-3">Title</th>
                                    <th className="px-6 py-3">Category</th>
                                    <th className="px-6 py-3">Price</th>
                                    <th className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product._id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <img src={product.image} className="w-10 h-10 object-contain border rounded" alt="" />
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900 max-w-xs truncate" title={product.title}>
                                            {product.title}
                                        </td>
                                        <td className="px-6 py-4">{product.category}</td>
                                        <td className="px-6 py-4">₹{product.price}</td>
                                        <td className="px-6 py-4 text-right">
                                            <button 
                                                onClick={() => openEditForm(product)}
                                                className="font-medium text-blue-600 hover:underline mr-4"
                                            >
                                                Edit
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(product._id)}
                                                className="font-medium text-red-600 hover:underline"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}
export default AdminDashboard;