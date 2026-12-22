import { Navigate } from "react-router";
import { useAuth } from "../context/authContext";

const PublicRoute = ({ children }) => {
  const { token } = useAuth();

  // If already logged in → redirect to dashboard
  return token ? <Navigate to="/dashboard" replace /> : children;
};

export default PublicRoute;