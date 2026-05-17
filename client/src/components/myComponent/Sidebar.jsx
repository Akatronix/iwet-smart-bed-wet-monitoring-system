import {
  Home,
  History,
  Settings,
  LogOut,
  Droplets, // Replaced Sprout
} from "lucide-react";

// import imageLogo from "@/assets/logo.png"; // Uncomment if you have a custom logo image
import { useAuthStore } from "@/stores/userStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import api from "@/services/api";
import { useUserDataStore } from "@/stores/userDataStore";

export const Sidebar = ({ setMenu, activeMenu }) => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const { userData } = useUserDataStore();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await api.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/logout`);
      localStorage.removeItem("accessToken");
      toast.success("Logged out successfully!");
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("An error occurred during logout.");
    } finally {
      logout();
      navigate("/login");
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div className="inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden" />

      {/* Sidebar */}
      <aside className="left-0 top-0 h-full w-72 bg-white border-r border-slate-200 z-50 transition-transform duration-300 lg:translate-x-0 -translate-x-full">
        {/* Logo Area */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            {/* If you have an image logo, uncomment this and remove the div below */}
            {/* <img
              src={imageLogo}
              alt="iWet Logo"
              className="w-10 h-10 object-cover rounded-xl"
            /> */}

            {/* Icon Logo Placeholder */}
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200">
              <Droplets className="w-6 h-6 text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold bg-linear-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                iWet
              </h1>
              <p className="text-xs text-slate-500">Smart Bed Monitor</p>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="p-4 space-y-1">
          <button
            onClick={() => {
              setMenu("dashboard");
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm ${
              activeMenu === "dashboard"
                ? "bg-indigo-50 text-indigo-600 font-semibold"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Home size={20} />
            Dashboard
          </button>
          <button
            onClick={() => {
              setMenu("history");
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm ${
              activeMenu === "history"
                ? "bg-indigo-50 text-indigo-600 font-semibold"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <History size={20} />
            History
          </button>
        </nav>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100 bg-white">
          <div className="space-y-1 mb-4">
            <button
              onClick={() => {
                setMenu("settings");
              }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors text-sm ${
                activeMenu === "settings"
                  ? "bg-indigo-50 text-indigo-600 font-semibold"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Settings size={18} />
              Settings
            </button>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 text-sm font-medium mt-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <LogOut size={18} />
              {isLoggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button className="w-full p-3 rounded-xl hover:bg-slate-50 transition-all flex items-center gap-3 group">
              <div className="w-10 h-10 bg-linear-to-br from-indigo-500 to-violet-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:shadow-lg transition-shadow">
                {userData ? userData.username.charAt(0).toUpperCase() : "U"}
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {userData ? userData.username : "Guest"}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {userData ? userData.email : "please login to see email"}
                </p>
              </div>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
