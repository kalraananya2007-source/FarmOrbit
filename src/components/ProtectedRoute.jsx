
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute() {
  const { isLoggedIn, loading } = useAuth();
  const location = useLocation();

  // Wait until saved login session is restored.
  if (loading) {
    return <div className="loading">Checking authentication...</div>;
  }

  // Redirect unauthenticated users to login.
  if (!isLoggedIn) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
