// import React, { useContext } from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import AuthContext from "./context/AuthContext";

// import Login from "./components/Login";
// import Register from "./components/Register";
// import UserDashboard from "./components/UserDashboard";
// import AdminDashboard from "./components/AdminDashboard";
// import Cart from "./components/Cart";
// import Orders from "./components/Order";

// function App() {
//   const { loggedIn, role, loading } = useContext(AuthContext);

  
//   if (loading) {
//       return <div className="loading-screen">Loading...</div>; 
//   }

//   return (
//     <Routes>
     
//       {loggedIn === false && (
//         <>
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="*" element={<Navigate to="/login" />} />
//         </>
//       )}

      
//       {loggedIn === true && (
//         <>
//           {role === "user" && (<>
//           <Route path="/dashboard" element={<UserDashboard />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/orders" element={<Orders />} />
//           </>)}
//           {role === "admin" && <Route path="/admin" element={<AdminDashboard />} />}
          
        
//           <Route path="/" element={<Navigate to={role === 'admin' ? '/admin' : '/dashboard'} />} />
//           <Route path="*" element={<Navigate to={role === 'admin' ? '/admin' : '/dashboard'} />} />
//         </>
//       )}
//     </Routes>
//   );
// }

// export default App;



import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthContext from "./context/AuthContext";

import Login from "./components/Login";
import Register from "./components/Register";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import Cart from "./components/Cart";
import Orders from "./components/Order";
import Footer from "./components/Footer"; // 1. Import Footer

function App() {
  const { loggedIn, role, loading } = useContext(AuthContext);

  if (loading) {
      return <div className="loading-screen">Loading...</div>; 
  }

  return (
    // 2. Main Wrapper: Sets up vertical flex layout
    <div className="flex flex-col min-h-screen">
      
      {/* 3. Content Area: Grows to fill available space */}
      <div className="flex-grow">
        <Routes>
          
          {loggedIn === false && (
            <>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </>
          )}

          {loggedIn === true && (
            <>
              {role === "user" && (
                <>
                  <Route path="/dashboard" element={<UserDashboard />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/orders" element={<Orders />} />
                </>
              )}
              
              {role === "admin" && <Route path="/admin" element={<AdminDashboard />} />}
              
              {/* Redirects */}
              <Route path="/" element={<Navigate to={role === 'admin' ? '/admin' : '/dashboard'} />} />
              <Route path="*" element={<Navigate to={role === 'admin' ? '/admin' : '/dashboard'} />} />
            </>
          )}
        </Routes>
      </div>

      <Footer />

    </div>
  );
}

export default App;