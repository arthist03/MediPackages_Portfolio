import { Link } from "react-router-dom";
import { Twitter, Linkedin, Github } from "lucide-react";
import { MedicalSearchIcon } from "./MedicalSearchIcon";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-oceanic/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-electric/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <div className="col-span-1 md:col-span-6 lg:col-span-5">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg shadow-oceanic/20 group-hover:shadow-oceanic/40 transition-shadow">
                <MedicalSearchIcon className="w-full h-full" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-oceanic group-hover:to-electric transition-colors">
                MediPackages
              </span>
            </Link>
            <p className="text-slate-400 max-w-md mb-8 leading-relaxed font-medium">
              Simplifying healthcare with AI-powered search, MAA YOJANA & PMJAY
              rule validation, and real-time package finding.
            </p>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-oceanic/90 mb-6 bg-oceanic/10 w-fit px-3 py-1.5 rounded-full border border-oceanic/20">
              Developed by AIIMS Jodhpur
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-oceanic hover:border-oceanic hover:text-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-oceanic/30"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-oceanic hover:border-oceanic hover:text-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-oceanic/30"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-oceanic hover:border-oceanic hover:text-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-oceanic/30"
              >
                <Github size={18} />
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-3 lg:col-span-2 lg:col-start-8">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
              Product
            </h3>
            <ul className="space-y-4 font-medium">
              <li>
                <Link
                  to="/features"
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-electric opacity-0 group-hover:opacity-100 transition-opacity"></span> Features
                </Link>
              </li>
              <li>
                <Link to="/subscribe" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric opacity-0 group-hover:opacity-100 transition-opacity"></span> Pricing
                </Link>
              </li>
              <li>
                <Link to="#" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric opacity-0 group-hover:opacity-100 transition-opacity"></span> Case Studies
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric opacity-0 group-hover:opacity-100 transition-opacity"></span> Reviews
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3 lg:col-span-2">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
              Company
            </h3>
            <ul className="space-y-4 font-medium">
              <li>
                <Link
                  to="/about"
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-oceanic opacity-0 group-hover:opacity-100 transition-opacity"></span> About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-oceanic opacity-0 group-hover:opacity-100 transition-opacity"></span> Contact
                </Link>
              </li>
              <li>
                <a
                  href="https://arthist03.github.io/medipackages-legal/privacy-policy.html"
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-oceanic opacity-0 group-hover:opacity-100 transition-opacity"></span> Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-medium">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Team MediPackages. Made with <span className="text-red-500">♥</span> in
            India 🇮🇳.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            <a
              href="https://arthist03.github.io/medipackages-legal/terms-and-conditions.html"
              className="hover:text-white transition-colors"
            >
              Terms
            </a>
            <a
              href="https://arthist03.github.io/medipackages-legal/privacy-policy.html"
              className="hover:text-white transition-colors"
            >
              Privacy
            </a>
            <a
              href="https://arthist03.github.io/medipackages-legal/privacy-policy.html#cookies"
              className="hover:text-white transition-colors"
              aria-label="Cookie preferences"
            >
              Cookie Preferences
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
