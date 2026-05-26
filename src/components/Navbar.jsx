import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Customers', href: '#testimonials' },
    { name: 'Resources', href: '#scale' },
    { name: 'Pricing', href: '#pricing' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-dark/10 bg-brand-dark px-4 py-4 md:px-8 text-white transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <svg className="h-6 w-6 text-brand-lime" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-extrabold text-2xl text-white">finto</span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <a 
              key={idx} 
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-brand-lime transition-colors duration-200 py-2"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#cta" className="text-sm font-semibold text-white hover:text-brand-lime transition-colors">
            Sign In
          </a>
          <a
            href="#cta"
            className="rounded-full bg-brand-lime px-5 py-2 text-sm font-semibold text-brand-dark hover:bg-brand-lime-hover shadow-lg shadow-brand-lime/10 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Open an Account
          </a>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-slate-300 hover:text-white md:hidden focus:outline-none"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-brand-dark mt-4 border-t border-white/10">
          <div className="flex flex-col gap-4 py-6">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-semibold py-2 text-slate-200 hover:text-brand-lime"
              >
                {link.name}
              </a>
            ))}
            <hr className="border-white/10 my-2" />
            <div className="flex flex-col gap-3">
              <a 
                href="#cta" 
                onClick={() => setIsOpen(false)}
                className="text-center text-sm font-semibold py-2.5 text-white hover:text-brand-lime transition-colors"
              >
                Sign In
              </a>
              <a
                href="#cta"
                onClick={() => setIsOpen(false)}
                className="rounded-full bg-brand-lime text-center py-2.5 text-sm font-semibold text-brand-dark hover:bg-brand-lime-hover shadow-lg shadow-brand-lime/10 transition-colors"
              >
                Open an Account
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
