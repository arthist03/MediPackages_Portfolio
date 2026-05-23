import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, LogOut } from "lucide-react";
import { MagnetButton } from "./MagnetButton";
import { MedicalSearchIcon } from "./MedicalSearchIcon";
import { cn } from "@/lib/utils";
import { onAuthChange, signOut } from "../lib/firebase";
import type { User as FirebaseUser } from "firebase/auth";

const navLinks = [
  { name: "Home", subText: "Welcome", path: "/" },
  { name: "Features", subText: "About App", path: "/features" },
  { name: "Pricing", subText: "Pro Plans", path: "/subscribe" },
  { name: "About Us", subText: "Developers", path: "/about" },
  { name: "Contact", subText: "Reach Out To Us", path: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  // Listen for auth state
  useEffect(() => {
    const unsub = onAuthChange((u) => setUser(u));
    return unsub;
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const userInitial = user ? (user.displayName || user.email || "?")[0].toUpperCase() : "";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-2 sm:py-3" : "py-4 sm:py-6",
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between rounded-full transition-all duration-500",
            scrolled
              ? "glass-panel px-3 py-2 sm:px-5 sm:py-2.5"
              : "bg-transparent px-2 py-2",
          )}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div
              className={cn(
                "rounded-xl overflow-hidden shadow-md group-hover:shadow-electric/40 transition-all duration-300",
                scrolled ? "w-9 h-9" : "w-10 h-10",
              )}
            >
              <MedicalSearchIcon className="w-full h-full" />
            </div>
            <span
              className={cn(
                "font-display font-bold tracking-tight transition-all duration-300",
                scrolled
                  ? "text-slate-900"
                  : location.pathname === "/about"
                  ? "text-white"
                  : "text-slate-900",
                scrolled ? "text-lg" : "text-xl",
              )}
            >
              MediPackages
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className={cn(
              "hidden md:flex items-center nav-9",
              scrolled && "compact",
            )}
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  data-text={link.subText}
                  className={cn("item", isActive && "is-active")}
                >
                  <span className="linktext" data-text={link.subText}>
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* CTA & User Avatar & Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* User Avatar */}
            {user && (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200 ring-2 ring-white/80"
                  title={user.displayName || user.email || "Account"}
                >
                  {userInitial}
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-12 w-64 bg-white rounded-xl border border-slate-200 shadow-xl p-3 z-50"
                    >
                      <div className="flex items-center gap-3 px-2 py-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                          {userInitial}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">{user.displayName || "User"}</p>
                          <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        </div>
                      </div>
                      <div className="h-px bg-slate-100 my-2" />
                      <button
                        onClick={() => { signOut(); setDropdownOpen(false); }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div className="hidden md:block">
              <MagnetButton
                variant="primary"
                className={cn(
                  "transition-all duration-300",
                  scrolled ? "py-2 px-5 text-[13px]" : "py-2.5 px-6",
                )}
                onClick={() => navigate("/get-started")}
              >
                Get Started
              </MagnetButton>
            </div>
            <button
              className="md:hidden p-2 text-oceanic"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-2 mx-4 p-4 glass-panel rounded-2xl md:hidden flex flex-col gap-2 shadow-xl max-h-[75vh] overflow-y-auto"
          >
            {/* Mobile user info */}
            {user && (
              <div className="flex items-center gap-3 px-3 py-2 mb-2 bg-slate-50 rounded-xl">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                  {userInitial}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900 truncate">{user.displayName || "User"}</p>
                  <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                </div>
                <button onClick={() => { signOut(); setMobileMenuOpen(false); }} className="text-red-500 p-1">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  location.pathname === link.path
                    ? "bg-oceanic/10 text-oceanic"
                    : "text-electric hover:bg-slate-50",
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-slate-200">
              <MagnetButton
                variant="primary"
                className="w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/get-started");
                }}
              >
                Get Started
              </MagnetButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
