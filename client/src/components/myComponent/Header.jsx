import { Menu } from "lucide-react";

export const Header = ({ setIsMobileMenuOpen }) => {
  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 py-3.5 sticky top-0 z-30">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <Menu size={20} className="text-slate-600" />
          </button>

          {/* Branding (Visible on Mobile/Tablet when sidebar is collapsed/hidden) */}
          <div className="flex items-center gap-2.5">
            <div>
              <p className="text-[16px] text-slate-400 -mt-1 font-medium tracking-wide uppercase">
                Smart Bed Monitor
              </p>
            </div>
          </div>
        </div>

        {/* Right side - Placeholder for User/Battery if needed later */}
        <div />
      </div>
    </header>
  );
};

export default Header;
