import { createContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

function AuthContextProvider({ children }) {
  const [loggedIn, setLoggedIn] = useState(undefined);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  async function getLoggedIn() {
    try {
      // Do not set loading(true) here, it causes flickering/unmounting
      const res = await axios.get("http://localhost:5000/auth/loggedIn", {
        withCredentials: true
      });
      setLoggedIn(res.data.status);
      setRole(res.data.role);
    } catch (err) {
      setLoggedIn(false);
      setRole(null);
    } finally {
      setLoading(false);
    }
  }

  // === NEW FUNCTION: Call this after Login Success ===
  const loginManual = (userRole) => {
    setLoggedIn(true);
    setRole(userRole);
  };

  useEffect(() => {
    getLoggedIn();
  }, []);

  return (
    <AuthContext.Provider value={{ loggedIn, getLoggedIn, role, loading, loginManual }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
export { AuthContextProvider };