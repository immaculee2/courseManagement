import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { token, role } = useContext(AuthContext);

  if (!token || role !== "SUPERVISOR") {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;