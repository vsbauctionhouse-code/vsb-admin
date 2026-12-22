// components/PrivateRoute.jsx
import { Navigate } from "react-router";
import { useAuth } from "../context/authContext";

const PrivateRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/signin" replace />;
};

export default PrivateRoute;
