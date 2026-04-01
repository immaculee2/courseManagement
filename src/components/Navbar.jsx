import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800/80 bg-slate-900 text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          to="/dashboard"
          className="font-serif text-xl font-semibold tracking-tight text-white transition-opacity hover:opacity-90 sm:text-2xl"
        >
          Course Management
        </Link>
        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/dashboard"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            Dashboard
          </Link>
          <Link
            to="/create"
            className="rounded-lg bg-teal-500 px-3 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-400"
          >
            New course
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-slate-600 bg-transparent px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-rose-400/60 hover:bg-rose-950/40 hover:text-rose-100"
          >
            Log out
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
