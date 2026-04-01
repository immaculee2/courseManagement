import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { AuthContext } from "../context/authContext";
import FlashBanner from "../components/FlashBanner";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      const accessToken = res.data.accessToken;
      const role = res.data.role;

      if (role !== "SUPERVISOR") {
        setError("Only supervisors can access this application. Your account does not have supervisor privileges.");
        return;
      }

      login(accessToken, role);
      navigate("/dashboard", {
        state: {
          flash: {
            type: "success",
            message: "Signed in successfully. Welcome back.",
          },
        },
      });
    } catch (err) {
      console.error("Login error:", err);
      const msg =
        err.response?.data?.message ||
        err.response?.statusText ||
        "We could not sign you in. Check your email and password, then try again.";
      setError(typeof msg === "string" ? msg : "Login failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgb(20 184 166 / 0.35), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgb(51 65 85 / 0.5), transparent)",
        }}
      />
      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-400/90">
            Supervisor access
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Sign in
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Manage courses for your department.
          </p>
        </div>
        <form
          onSubmit={handleLogin}
          className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-sm"
        >
          {error ? <FlashBanner type="error" message={error} /> : null}
          <div className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={submitting}
                className="w-full rounded-lg border border-slate-600 bg-slate-950/50 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none ring-teal-500/0 transition-[box-shadow,border-color] focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30 disabled:cursor-not-allowed disabled:opacity-70"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={submitting}
                className="w-full rounded-lg border border-slate-600 bg-slate-950/50 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none transition-[box-shadow,border-color] focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30 disabled:cursor-not-allowed disabled:opacity-70"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="mt-8 flex w-full min-h-[3rem] items-center justify-center rounded-lg bg-teal-500 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-900/30 transition-colors hover:bg-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 disabled:cursor-not-allowed disabled:bg-teal-500/60"
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950"
                  aria-hidden
                />
                Signing in…
              </span>
            ) : (
              "Continue to dashboard"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
