"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when a link is clicked
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Initiatives", href: "#initiatives" },
    { name: "Leadership", href: "#leadership" },
    { name: "Highlights", href: "#highlights" },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/95 dark:bg-[#1A0524]/95 backdrop-blur-md shadow-md border-b border-we-gold-main/20" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* 1. Logo Section */}
          <Link href="#home" className="flex items-center gap-2" onClick={closeMenu}>
            <span className="text-4xl font-serif font-bold text-gold-gradient tracking-wider">
              WE
            </span>
            <span className={`hidden sm:block text-sm font-sans uppercase tracking-widest font-semibold mt-1 transition-colors ${scrolled ? "text-we-purple-dark dark:text-we-gold-light" : "text-white dark:text-we-gold-light"}`}>
              Society
            </span>
          </Link>

          {/* 2. Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 font-sans font-medium">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`transition-colors hover:text-we-gold-main ${
                  scrolled ? "text-we-purple-dark dark:text-gray-200" : "text-gray-100"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* 3. Call to Action Button (Desktop) */}
          <div className="hidden md:flex items-center">
            <Link 
              href="#join" 
              className="bg-we-gold-main text-we-purple-dark hover:bg-we-gold-light px-6 py-2.5 rounded-md font-bold transition-all duration-300 shadow-[0_4px_14px_0_rgba(212,175,55,0.39)] hover:-translate-y-0.5"
            >
              Join Us
            </Link>
          </div>

          {/* 4. Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md focus:outline-none transition-colors ${scrolled ? "text-we-purple-dark dark:text-we-gold-light" : "text-white"}`}
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                // 'X' Close Icon
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger Menu Icon
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 5. Mobile Menu Overlay (Slides down smoothly) */}
      <div 
        className={`md:hidden absolute top-20 left-0 w-full bg-white dark:bg-[#1A0524] shadow-xl border-b border-we-gold-main/20 transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col font-sans">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={closeMenu}
              className="block px-3 py-4 text-base font-medium text-we-purple-dark dark:text-gray-200 hover:text-we-gold-main hover:bg-we-purple-light/5 rounded-md border-b border-gray-100 dark:border-gray-800"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="#join"
            onClick={closeMenu}
            className="block px-3 py-4 mt-4 text-center text-base font-bold bg-we-gold-main text-we-purple-dark rounded-md shadow-sm"
          >
            Join Us
          </Link>
        </div>
      </div>
    </nav>
  );
}