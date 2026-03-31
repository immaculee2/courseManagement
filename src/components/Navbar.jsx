import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between">

      <h1 className="text-xl font-bold">
        University Course Dashboard
      </h1>

      <button
        onClick={handleLogout}
        className="bg-red-500 px-4 py-1 rounded"
      >
        Logout
      </button>

    </div>
  );
};

export default Navbar;