import { Link } from "react-router-dom";
import { Twitter, Linkedin, Github } from "lucide-react";
import { MedicalSearchIcon } from "./MedicalSearchIcon";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md">
                <MedicalSearchIcon className="w-full h-full" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                MediPackages
              </span>
            </Link>
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
              Simplifying healthcare with AI-powered search, MAA YOJANA & PMJAY
              rule validation, and real-time package finding.
            </p>
            <p className="text-[11px] uppercase tracking-[0.14em] text-electric/80 mb-6">
              Developed by AIIMS Jodhpur
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 rounded-full bg-slate-800 hover:bg-oceanic hover:text-white transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-slate-800 hover:bg-oceanic hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-slate-800 hover:bg-oceanic hover:text-white transition-colors"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Product
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/features"
                  className="hover:text-electric transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link to="/subscribe" className="hover:text-electric transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-electric transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-electric transition-colors">
                  Reviews
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Company
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/about"
                  className="hover:text-electric transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-electric transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="https://arthist03.github.io/medipackages-legal/privacy-policy.html"
                  className="hover:text-electric transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Team MediPackages. Made with 💙 in
            India 🇮🇳.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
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
