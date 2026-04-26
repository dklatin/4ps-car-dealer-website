"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Car, Phone } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Vehicles", href: "/vehicles" },
  { name: "Sell Your Car", href: "/sell-your-car" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      {/* Top bar */}
      <div className="gradient-bg text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <Phone size={14} />
            <span>+92 300 000 0000</span>
          </div>
          <span className="hidden sm:block">
            Import &middot; Export &middot; Buy &middot; Sell
          </span>
          <Link
            href="/admin"
            className="hover:text-accent-300 transition-colors"
          >
            Admin Portal
          </Link>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Car className="text-accent-400" size={28} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary-900 leading-tight">
                4P&apos;s Car Dealer
              </h1>
              <p className="text-xs text-gray-500 -mt-0.5">
                Pakistan&apos;s Trusted Choice
              </p>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent-500 after:transition-all hover:after:w-full"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/sell-your-car" className="btn-accent text-sm py-2">
              Sell Your Car
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-100 pt-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block py-2 text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/sell-your-car"
              className="btn-accent block text-center text-sm py-2"
              onClick={() => setIsOpen(false)}
            >
              Sell Your Car
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
