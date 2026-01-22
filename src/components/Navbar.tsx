"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Briefcase } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Find Jobs", href: "/jobs" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-slate-900 rounded-xl blur-sm opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-2.5 rounded-xl group-hover:scale-110 transition-all duration-300 shadow-lg">
                <Briefcase className="h-6 w-6 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent tracking-tight">
              Alikair
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-4 py-2 text-gray-700 hover:text-slate-900 font-medium transition-all duration-200 rounded-lg group"
              >
                <span className="relative z-10">{link.name}</span>
                <div className="absolute inset-0 bg-gray-100 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-200"></div>
              </Link>
            ))}
          </div>

          {/* Login Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              href="/login"
              className="px-5 py-2.5 text-slate-900 font-semibold hover:bg-gray-100 transition-all duration-200 rounded-lg border-2 border-transparent hover:border-gray-200"
            >
              Candidate Login
            </Link>
            <Link
              href="/employer/login"
              className="px-6 py-2.5 bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-all duration-200 rounded-lg shadow-sm"
            >
              Employer Login
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative text-slate-900 p-2.5 rounded-lg transition-all duration-300 hover:bg-gray-100 group"
          >
            <div className="relative w-6 h-6">
              <Menu
                className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"}`}
              />
              <X
                className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[600px]" : "max-h-0"}`}
      >
        <div className="bg-white border-t border-gray-100">
          <div className="px-4 py-6 space-y-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-4 py-3 text-gray-700 hover:text-slate-900 hover:bg-gray-50 rounded-xl transition-all duration-200 font-medium transform hover:translate-x-1"
                onClick={() => setIsOpen(false)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Login Buttons */}
            <div className="space-y-3 pt-4">
              <Link
                href="/login"
                className="block text-center text-slate-900 border-2 border-slate-900 px-4 py-3.5 rounded-xl font-semibold hover:bg-slate-900 hover:text-white transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Candidate Login
              </Link>
              <Link
                href="/employer/login"
                className="block text-center bg-gradient-to-r from-slate-800 to-slate-900 text-white px-4 py-3.5 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
                onClick={() => setIsOpen(false)}
              >
                Employer Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
