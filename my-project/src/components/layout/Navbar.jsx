import { NavLink, Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronRight,
  LogOut,
  LayoutDashboard,
  Bell,
  User,
  Briefcase,
  Settings,
  ChevronDown,
  Sparkles
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navLinkStyle = ({ isActive }) =>
    `relative px-4 py-2 text-sm font-bold transition-all duration-200 flex items-center gap-2 ${isActive
      ? "text-brand-600"
      : "text-slate-600 hover:text-brand-600"
    }`;

  const activeIndicator = "after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-brand-600 after:rounded-full";

  const getInitials = (name) => {
    if (!name) return "??";
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${scrolled
        ? "bg-white/70 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] border-b border-slate-100 py-2"
        : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="group flex items-center gap-2.5 text-2xl font-display font-bold text-slate-900">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white rotate-3 group-hover:rotate-0 transition-all duration-300 shadow-lg ${user?.role === 'employer' ? "bg-slate-900 shadow-slate-200" : "bg-brand-600 shadow-brand-100"}`}>
              J
            </div>
            <span className="tracking-tight">
              Job<span className={user?.role === 'employer' ? "text-slate-900" : "text-brand-600"}>Sprint</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1">
            <NavLink to="/" className={({ isActive }) => `${navLinkStyle({ isActive })} ${isActive ? activeIndicator : ""}`}>
              Home
            </NavLink>
            <NavLink to="/jobs" className={({ isActive }) => `${navLinkStyle({ isActive })} ${isActive ? activeIndicator : ""}`}>
              {user?.role === 'employer' ? 'Marketplace' : 'Browse Jobs'}
            </NavLink>

            <div className="h-6 w-px bg-slate-200 mx-4" />

            {!user ? (
              <div className="flex items-center gap-2">
                <NavLink to="/login" className="px-5 py-2.5 text-sm font-bold text-slate-700 hover:text-brand-600 transition-colors">
                  Sign In
                </NavLink>
                <Link
                  to="/register"
                  className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-2xl hover:bg-brand-600 hover:shadow-xl hover:shadow-brand-100 transition-all active:scale-95"
                >
                  Join Community
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <button className="relative p-2.5 text-slate-400 hover:text-brand-600 hover:bg-slate-50 rounded-xl transition-all group">
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white group-hover:animate-ping" />
                </button>

                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="flex items-center gap-3 p-1.5 pl-3 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:shadow-md transition-all active:scale-95 group"
                  >
                    <div className="text-right hidden lg:block">
                      <p className="text-xs font-bold text-slate-900 leading-tight truncate max-w-[100px]">{user.name}</p>
                      <p className={`text-[9px] font-black uppercase tracking-widest ${user.role === 'employer' ? 'text-violet-600' : 'text-brand-600'}`}>{user.role}</p>
                    </div>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm transition-all ${user.role === 'employer' ? 'bg-slate-900 text-white' : 'bg-brand-100 text-brand-600'}`}>
                      {getInitials(user.name)}
                    </div>
                    <ChevronDown size={14} className={`text-slate-400 transition-transform duration-300 ${showProfileDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {showProfileDropdown && (
                    <div className="absolute top-full right-0 mt-3 w-64 bg-white rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-3 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="p-4 border-b border-slate-50 mb-2">
                        <p className="font-bold text-slate-900">{user.name}</p>
                        <p className="text-xs text-slate-400 truncate">{user.email}</p>
                      </div>

                      <div className="space-y-1">
                        <Link
                          to={user.role === 'employer' ? "/dashboard" : "/candidate-dashboard"}
                          onClick={() => setShowProfileDropdown(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-brand-600 rounded-xl transition-all"
                        >
                          <LayoutDashboard size={18} />
                          My Dashboard
                        </Link>
                        {user.role === 'candidate' && (
                          <Link
                            to="/jobs"
                            onClick={() => setShowProfileDropdown(false)}
                            className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-brand-600 rounded-xl transition-all"
                          >
                            <Briefcase size={18} />
                            Applied Jobs
                          </Link>
                        )}
                        <Link
                          to="/settings"
                          onClick={() => setShowProfileDropdown(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-brand-600 rounded-xl transition-all"
                        >
                          <Settings size={18} />
                          Settings
                        </Link>
                      </div>

                      <div className="mt-2 pt-2 border-t border-slate-50">
                        <button
                          onClick={() => {
                            logout();
                            setShowProfileDropdown(false);
                            navigate("/login");
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <LogOut size={18} />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </nav>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            {user && (
              <button className="p-2 text-slate-400 hover:text-brand-600 transition-colors">
                <Bell size={20} />
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-xl transition-all ${isOpen ? 'bg-slate-100 text-slate-900' : 'text-slate-600'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? "max-h-[100vh] opacity-100 py-6" : "max-h-0 opacity-0"
            }`}
        >
          <div className="flex flex-col space-y-2 bg-white rounded-[2rem] p-4 border border-slate-100 shadow-xl shadow-slate-200/40">
            {user && (
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl mb-2">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${user.role === 'employer' ? 'bg-slate-900 text-white' : 'bg-brand-600 text-white'}`}>
                  {getInitials(user.name)}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-black">{user.role}</p>
                </div>
              </div>
            )}

            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-brand-50 hover:text-brand-600 transition-all font-bold group"
            >
              <span className="flex items-center gap-3">
                <Sparkles size={18} className="text-slate-400 group-hover:text-brand-600" />
                Home
              </span>
              <ChevronRight size={16} className="text-slate-400" />
            </NavLink>
            <NavLink
              to="/jobs"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-brand-50 hover:text-brand-600 transition-all font-bold group"
            >
              <span className="flex items-center gap-3">
                <Briefcase size={18} className="text-slate-400 group-hover:text-brand-600" />
                Find Jobs
              </span>
              <ChevronRight size={16} className="text-slate-400" />
            </NavLink>

            <div className="pt-4 flex flex-col gap-3">
              {!user ? (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-4 text-center text-sm font-bold text-slate-700 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-4 text-center text-sm font-bold text-white bg-slate-900 rounded-2xl shadow-lg"
                  >
                    Get Started
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to={user.role === 'employer' ? "/dashboard" : "/candidate-dashboard"}
                    onClick={() => setIsOpen(false)}
                    className={`w-full py-4 flex items-center justify-center gap-3 text-sm font-bold text-white rounded-2xl shadow-lg ${user.role === 'employer' ? 'bg-slate-900' : 'bg-brand-600'}`}
                  >
                    <LayoutDashboard size={20} />
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                      navigate("/login");
                    }}
                    className="w-full py-4 flex items-center justify-center gap-3 text-sm font-bold text-red-600 bg-red-50 rounded-2xl hover:bg-red-100/50 transition-all"
                  >
                    <LogOut size={20} />
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

