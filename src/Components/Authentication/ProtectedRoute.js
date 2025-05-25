import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
const TOKEN_KEY = process.env.REACT_APP_COOKIE_PREFIX || "easy_solution";
const ProtectedRoute = ({ element }) => {
  const user = useSelector((state) => state.auth.user);
  const token = Cookies.get(TOKEN_KEY) || null;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // console.log('=================ProtectedRoute========================', user);

    if (user !== undefined) {
      setLoading(false);
    }
  }, [user]);

  if (loading) return <div>Loading...</div>; // Show a loader while checking user state
  return token ? element : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
