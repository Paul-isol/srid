import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { useAuth } from "@/context/AuthContext";
import { Menu, X, LogOut, Shield, ChevronDown } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "developers", label: "Developers", href: "#developers" },
  { id: "community", label: "Community", href: "#community" },
  { id: "careers", label: "Careers", href: "#careers" },
];

export default function Navbar() {
  const { user, isLoggedIn, logoutUser } = useAuth();
  const [activeTab, setActiveTab] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const authenticated = isLoggedIn();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center items-center py-3 md:py-4 px-3 sm:px-6 md:px-8 pointer-events-none">
        <div className="w-full max-w-7xl flex items-center justify-between pointer-events-auto gap-2">

          {/* Left Side: Brand Logo */}
          <AnimatePresence mode="popLayout">
            {!isScrolled && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2 shrink-0"
              >
                <Link to="/" className="flex items-center gap-2 group">
                  <div className="relative flex items-center justify-center w-8 h-8 rounded-sm bg-gradient-to-br from-white to-neutral-400 p-1 shadow-md">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-5 h-5 text-black transform group-hover:scale-105 transition-transform"
                    >
                      <path d="M4 18L10 6H14L8 18H4Z" />
                      <path d="M12 18L18 6H21L15 18H12Z" />
                    </svg>
                  </div>
                  <span className="text-lg md:text-xl font-bold tracking-tight text-white font-sans">
                    Balindar
                  </span>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Center: Floating Navigation Island */}
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className={`hidden md:block mx-auto flex items-center bg-white rounded-sm p-1 md:p-1.5 shadow-2xl border border-white/20 backdrop-blur-md transition-all duration-300 max-w-[95vw] ${
              isScrolled ? "shadow-neutral-900/60 ring-1 ring-white/20" : ""
            }`}
          >
            {/* Desktop & Tablet Navigation */}
            <nav className="hidden md:flex items-center space-x-1 relative">
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-3.5 lg:px-5 py-1.5 lg:py-2 text-xs lg:text-sm font-medium transition-colors duration-200 rounded-sm select-none cursor-pointer ${
                      isActive ? "text-white" : "text-neutral-700 hover:text-black"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-highlighter"
                        className="absolute inset-0 bg-neutral-950 rounded-sm shadow-sm"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Mobile Horizontal Navigation Island */}
            <nav className="flex md:hidden items-center space-x-0.5 relative overflow-x-auto no-scrollbar py-0.5 px-1 max-w-[80vw]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-2.5 py-1 text-xs font-medium transition-colors duration-200 rounded-sm whitespace-nowrap cursor-pointer ${
                      isActive ? "text-white" : "text-neutral-700 hover:text-black"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-highlighter-mobile"
                        className="absolute inset-0 bg-neutral-950 rounded-sm shadow-xs"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </motion.div>

          {/* Right Side: Auth / User Profile */}
          <AnimatePresence mode="popLayout">
            {!isScrolled && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="hidden md:flex items-center justify-end gap-2 lg:gap-3 shrink-0"
              >
                {authenticated && user ? (
                  /* User Profile Dropdown */
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                      className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full bg-neutral-900/90 border border-neutral-700/80 hover:border-neutral-500 hover:bg-neutral-800/90 transition-all text-white cursor-pointer shadow-md active:scale-95"
                    >
                      <Avatar src={user.photo} name={user.name} className="w-8 h-8" />
                      <span className="text-xs lg:text-sm font-medium max-w-[120px] truncate">
                        {user.name}
                      </span>
                      <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${isProfileDropdownOpen ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence>
                      {isProfileDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-64 rounded-xl bg-neutral-900/95 border border-neutral-800 backdrop-blur-xl shadow-2xl p-3 z-50 text-white"
                        >
                          {/* User Header Info */}
                          <div className="flex items-center gap-3 p-2 pb-3 border-b border-neutral-800">
                            <Avatar src={user.photo} name={user.name} className="w-10 h-10" />
                            <div className="flex flex-col min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-semibold text-sm truncate">{user.name}</span>
                                {user.role === "admin" && (
                                  <span className="inline-flex items-center gap-1 text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded-full font-medium">
                                    <Shield className="w-2.5 h-2.5" /> Admin
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-neutral-400 truncate">{user.email}</span>
                            </div>
                          </div>

                          {/* Menu Options */}
                          <div className="py-2 flex flex-col gap-1">
                            <div className="px-2 py-1.5 text-xs text-neutral-400 flex items-center justify-between">
                              <span>Phone</span>
                              <span className="text-neutral-200 font-mono">{user.phone || "N/A"}</span>
                            </div>
                          </div>

                          {/* Logout Button */}
                          <div className="pt-2 border-t border-neutral-800">
                            <button
                              onClick={() => {
                                setIsProfileDropdownOpen(false);
                                logoutUser();
                              }}
                              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs lg:text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors cursor-pointer"
                            >
                              <LogOut className="w-4 h-4" />
                              <span>Log out</span>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  /* Logged out state */
                  <>
                    <button
                      onClick={() => navigate("/auth/login")}
                      className="text-xs lg:text-sm font-medium text-neutral-300 hover:text-white px-2.5 lg:px-3 py-2 transition-colors cursor-pointer"
                    >
                      Login
                    </button>
                    <Button
                      onClick={() => navigate("/auth/register")}
                      variant="outline"
                      className="border-neutral-700 bg-neutral-900/80 hover:bg-neutral-800 text-white hover:text-white rounded-sm px-3.5 lg:px-5 py-1.5 lg:py-2 text-xs lg:text-sm font-medium hover:border-neutral-500 transition-all cursor-pointer"
                    >
                      Signup
                    </Button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className="md:hidden flex items-center justify-center p-2 rounded-sm bg-neutral-900/80 text-white border border-neutral-800 backdrop-blur-md active:scale-95 transition-transform pointer-events-auto"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer / Overlay Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden bg-neutral-900/95 border border-neutral-800 backdrop-blur-xl rounded-sm p-5 shadow-2xl space-y-4"
          >
            <div className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-4 py-2.5 rounded-sm text-sm font-medium transition-colors ${
                    activeTab === item.id
                      ? "bg-white text-black font-semibold"
                      : "text-neutral-300 hover:bg-neutral-800 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-neutral-800">
              {authenticated && user ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 p-2 bg-neutral-800/50 rounded-lg">
                    <Avatar src={user.photo} name={user.name} className="w-10 h-10" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-semibold text-sm text-white truncate">{user.name}</span>
                      <span className="text-xs text-neutral-400 truncate">{user.email}</span>
                    </div>
                  </div>
                  <Button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      logoutUser();
                    }}
                    variant="ghost"
                    className="w-full text-red-400 hover:text-red-300 hover:bg-red-500/10 justify-center py-2.5 text-sm rounded-sm gap-2"
                  >
                    <LogOut className="w-4 h-4" /> Log out
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  <Button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate("/auth/login");
                    }}
                    variant="ghost"
                    className="w-full text-neutral-300 hover:text-black justify-center py-2.5 text-sm rounded-sm"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate("/auth/register");
                    }}
                    className="w-full bg-white text-black hover:bg-neutral-200 justify-center py-2.5 text-sm font-medium rounded-sm"
                  >
                    Signup
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
