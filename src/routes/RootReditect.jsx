import { Navigate } from "react-router";
import { useAuth } from "../context/authContext";

const RootRedirect = () => {
  const { token } = useAuth();

  return token 
    ? <Navigate to="/dashboard" replace />
    : <Navigate to="/signin" replace />;
};

export default RootRedirect;