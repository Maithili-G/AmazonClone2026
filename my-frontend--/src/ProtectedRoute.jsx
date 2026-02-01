import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom"; // Fixed import
import AuthContext from "./context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { loggedIn, loading } = useContext(AuthContext);
  const navigate = useNavigate(); // "useNavigate" replaces "useRouter"

  // useEffect(() => {
  //   // If done loading and not logged in, go to login page
  //   if (!loading && !loggedIn) {
  //     navigate('/login'); // "navigate" replaces "router.push"
  //   }
  // }, [loggedIn, loading, navigate]);

  if (loading) {
    return <div>Loading...</div>;
  }

  // If not logged in, return null (waiting for redirect)
  if (!loggedIn) {
    return null;
  }

  // If logged in, show the page
  return children;
};

export default ProtectedRoute;