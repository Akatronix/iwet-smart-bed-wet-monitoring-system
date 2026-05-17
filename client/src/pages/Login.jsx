import { useState } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Activity,
  ShieldAlert,
  Droplets,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

// import logoImage from "@/assets/logo.png"; // Uncomment if you have a custom image
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { useAuthStore } from "@/stores/userStore";
import api from "@/services/api";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.post("/auth/login", formData);
      const { accessToken, user } = response.data;

      toast.success("Login successful!");

      setAuth(user, accessToken);

      navigate("/");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "An error occurred. Please try again.";
      toast.error(errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="hidden lg:flex flex-col items-start space-y-6">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            {/* Using icon placeholder if no image logo */}
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200">
              <Droplets className="w-7 h-7 text-white" />
            </div>

            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                iWet
              </h1>
              <p className="text-sm text-slate-500 font-medium tracking-wide">
                Smart Bed Monitor
              </p>
            </div>
          </div>

          {/* Welcome Text */}
          <h2 className="text-4xl font-bold text-slate-900 leading-tight">
            Welcome Back to <span className="text-indigo-600">Smart Care</span>
          </h2>

          <p className="text-lg text-slate-600">
            Access your dashboard to monitor bed wetting events, sensor health,
            and receive instant caregiver alerts for better care management.
          </p>

          {/* Feature Cards */}
          <div className="space-y-4 w-full">
            <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-2 bg-indigo-50 rounded-lg">
                <Activity className="text-indigo-600" size={20} />
              </div>
              <div>
                <p className="font-semibold text-slate-900">
                  Sensor Health Analysis
                </p>
                <p className="text-sm text-slate-500">
                  Real-time wetness & temp monitoring
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-2 bg-violet-50 rounded-lg">
                <ShieldAlert className="text-violet-600" size={20} />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Instant Alerts</p>
                <p className="text-sm text-slate-500">
                  Caregiver notification system
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <Card className="p-8 w-full max-w-md mx-auto lg:max-w-none">
          <div className="text-center mb-8">
            {/* Mobile Header */}
            <div className="lg:hidden flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                <Droplets className="w-7 h-7 text-white" />
              </div>
              <div className="text-left">
                <h1 className="text-xl font-bold text-slate-900">iWet</h1>
                <p className="text-xs text-slate-500 font-medium tracking-wide">
                  Smart Bed Monitor
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
            <p className="text-sm text-slate-500 mt-2">
              Sign in to monitor your bed sensors
            </p>
            {error && <p className="text-rose-500 mt-2 text-sm">{error}</p>}
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  placeholder="caregiver@example.com"
                  required
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    setError(null);
                  }}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({ ...formData, password: e.target.value });
                    setError(null);
                  }}
                  placeholder="•••••••••"
                  className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              className="w-full py-3 !bg-indigo-600 hover:!bg-indigo-700 text-white shadow-lg shadow-indigo-200"
              type="submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
              <ArrowRight size={18} />
            </Button>
          </form>

          {/* Signup Link */}
          <p className="text-center text-sm text-slate-600 mt-6">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="text-indigo-600 hover:text-indigo-700 font-semibold"
            >
              Create account
            </a>
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Login;
