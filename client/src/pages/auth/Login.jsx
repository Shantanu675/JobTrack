
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.email.trim() || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await login({
        email: form.email.trim(),
        password: form.password,
      });

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] lg:grid lg:grid-cols-2">
      {/* Left brand panel */}
      <section className="relative hidden min-h-screen overflow-hidden bg-[#312E81] px-14 py-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/10" />
        <div className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-3xl" />

        <Link to="/" className="relative z-10 flex items-center gap-3">
          <img
            src="/jobtrack-logo.svg"
            alt="JobTrack"
            className="h-11 w-11"
          />
          <span className="text-2xl font-bold tracking-tight">
            JobTrack
          </span>
        </Link>

        <div className="relative z-10 max-w-xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-indigo-100">
            <TrendingUp size={16} />
            Take control of your career journey
          </div>

          <h1 className="text-5xl font-bold leading-[1.15] tracking-tight">
            Every opportunity.
            <br />
            One organized
            <br />
            <span className="text-indigo-300">workspace.</span>
          </h1>

          <p className="mt-7 max-w-md text-lg leading-8 text-indigo-100/80">
            Track applications, prepare for interviews and
            stay ahead of every opportunity with JobTrack.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <BriefcaseBusiness className="mb-4 text-indigo-300" size={25} />
              <p className="font-semibold">All applications</p>
              <p className="mt-1 text-sm text-indigo-100/70">
                Organized in one place
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <ShieldCheck className="mb-4 text-indigo-300" size={25} />
              <p className="font-semibold">Stay in control</p>
              <p className="mt-1 text-sm text-indigo-100/70">
                Never miss a follow-up
              </p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-sm text-indigo-200/60">
          © {new Date().getFullYear()} JobTrack. Built for your next opportunity.
        </p>
      </section>

      {/* Login form */}
      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <img
              src="/jobtrack-logo.svg"
              alt="JobTrack"
              className="h-10 w-10"
            />
            <span className="text-2xl font-bold tracking-tight text-gray-900">
              JobTrack
            </span>
          </div>

          <div className="mb-9">
            <p className="mb-3 text-sm font-semibold text-indigo-600">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Enter your details to continue managing your career journey.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
              </div>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">NEW TO JOBTRACK?</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <Link
            to="/register"
            className="flex w-full items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-indigo-200 hover:bg-indigo-50/50"
          >
            Create an account
          </Link>

          <p className="mt-10 text-center text-xs leading-5 text-gray-400">
            By continuing, you agree to use JobTrack responsibly.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Login;
