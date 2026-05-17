import {
  LogOut,
  X,
  Droplets,
  Home,
  History,
  ChevronRight,
  Settings,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useUserDataStore } from "@/stores/userDataStore";
import { useAuthStore } from "@/stores/userStore";
import api from "@/services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const navigationItems = [
  {
    name: "Dashboard",
    value: "dashboard",
    icon: Home,
  },
  {
    name: "History",
    value: "history",
    icon: History,
  },
  {
    name: "Settings",
    value: "settings",
    icon: Settings,
  },
];

const MobileMenu = ({ isOpen, setIsOpen, setMenu, activeMenu }) => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { userData } = useUserDataStore();
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest(".mobile-menu-container")) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      // Prevent body scroll when menu is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      // Restore body scroll
      document.body.style.overflow = "unset";
    };
  }, [isOpen, setIsOpen]);

  // Handle menu item click
  const handleMenuItemClick = (menuValue) => {
    setMenu(menuValue);
    setIsOpen(false);
  };

  // Close menu on Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, setIsOpen]);

  if (!isOpen) return null;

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
      logout(); // Call the store action
      navigate("/login"); // Navigate
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity lg:hidden"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu Panel */}
      <div className="mobile-menu-container fixed inset-y-0 left-0 z-50 w-80 max-w-xs bg-white border-r border-slate-200 shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden">
        {/* Menu Header with Branding */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">iWet</h2>
              <p className="text-[10px] text-slate-500 -mt-1 font-medium tracking-wide uppercase">
                Smart Bed Monitor
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav
          className="flex-1 overflow-y-auto px-4 py-6"
          aria-label="Main navigation"
        >
          <div className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.value}
                  onClick={() => handleMenuItemClick(item.value)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-3 text-sm font-semibold rounded-xl transition-colors focus:outline-none",
                    activeMenu === item.value
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-slate-600 hover:bg-slate-50",
                  )}
                  aria-current={activeMenu === item.value ? "page" : undefined}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="truncate">{item.name}</span>
                  {activeMenu === item.value && (
                    <ChevronRight className="w-4 h-4 ml-auto shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 space-y-3 border-t border-slate-100 bg-slate-50/50">
          {/* Logout Button */}
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-rose-600 bg-white border border-rose-200 hover:bg-rose-50 hover:border-rose-300 text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LogOut size={18} />
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>

          {/* User Profile Button */}
          <button className="w-full p-3 rounded-xl hover:bg-slate-100 transition-all flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:shadow-lg transition-shadow">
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
    </>
  );
};

export default MobileMenu;
