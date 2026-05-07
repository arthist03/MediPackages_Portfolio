import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { MagnetButton } from "./MagnetButton";
import { MedicalSearchIcon } from "./MedicalSearchIcon";
import { cn } from "@/lib/utils";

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
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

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
              ? "bg-white/80 backdrop-blur-xl border border-white/70 shadow-[0_10px_30px_rgba(0,82,212,0.12)] px-3 py-2 sm:px-5 sm:py-2.5"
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
                "font-display font-bold tracking-tight text-slate-900 transition-all duration-300",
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

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <MagnetButton
                variant="primary"
                className={cn(
                  "transition-all duration-300",
                  scrolled ? "py-2 px-5 text-[13px]" : "py-2.5 px-6",
                )}
                onClick={() => {
                  navigate("/get-started");
                }}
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
