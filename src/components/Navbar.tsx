"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/venue", label: "Venue" },
    { href: "/donate", label: "Donate" },
    { href: "/contact", label: "Contact" },
    { href: "/livestream", label: "Live Stream" },
    { href: "/prayers", label: "Prayers" },
    { href: "/verses", label: "Verses" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-r from-blue-700 to-purple-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <span className="text-2xl md:text-3xl font-extrabold text-white tracking-widest">
            Our Church
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-white font-semibold text-lg">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative group transition-all duration-300 ${
                pathname === item.href ? "underline font-bold" : ""
              }`}
            >
              {item.label}
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-yellow-400 transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-b from-blue-700 to-purple-700 px-6 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`text-white font-semibold text-lg transition-all duration-300 ${
                pathname === item.href ? "underline font-bold" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
