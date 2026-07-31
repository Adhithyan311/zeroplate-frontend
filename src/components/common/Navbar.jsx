import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";
import { Link } from "react-router-dom";
import "./Navbar.css";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Impact", href: "#impact" },
  { name: "Resources", href: "#faq" },
];

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="navbar"
    >
      <div className="navbar-container">
        {/* LEFT: ZeroPlate Logo */}
        <div className="navbar-left">
          <Logo logoOnly={false} />
        </div>

        {/* CENTER: Navigation Links */}
        <div className="navbar-center hidden md:flex">
          <ul className="navbar-links">
            {navItems.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="nav-link">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT: Primary CTA Button + Mobile Toggle */}
        <div className="navbar-right flex items-center gap-3">
          <Link to="/choose-login" className="hidden sm:block">
            <Button variant="primary" size="md">
              Get Started
            </Button>
          </Link>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-6 py-4 space-y-3 shadow-lg"
          >
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm font-semibold text-slate-700 hover:text-emerald-600 transition"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-slate-100">
              <Link to="/choose-login" onClick={() => setMobileMenuOpen(false)} className="block w-full">
                <Button variant="primary" size="md" fullWidth>
                  Get Started
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;