"use client";
import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Classes", href: "#classes" },
  { label: "Schedule", href: "#schedule" },
  { label: "Membership", href: "#membership" },
  { label: "About", href: "#trainer" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-navy/95 backdrop-blur-sm border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-2">
            <div className="text-gold font-black text-xl tracking-tighter leading-none">
              MF
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-bold text-sm tracking-widest uppercase leading-none">
                Mega Fitness
              </div>
              <div className="text-gold/80 text-[10px] tracking-widest uppercase">
                Center
              </div>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/80 hover:text-gold text-sm font-medium transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#membership"
              className="bg-gold hover:bg-gold-600 text-navy font-bold text-sm px-5 py-2 rounded transition-colors"
            >
              Join Now
            </a>
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <div className="w-5 h-0.5 bg-current mb-1" />
            <div className="w-5 h-0.5 bg-current mb-1" />
            <div className="w-5 h-0.5 bg-current" />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-navy-800 border-t border-gold/20 px-4 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-white/80 hover:text-gold text-sm font-medium border-b border-white/5 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#membership"
            onClick={() => setOpen(false)}
            className="block mt-3 bg-gold text-navy font-bold text-sm px-5 py-2.5 rounded text-center"
          >
            Join Now
          </a>
        </div>
      )}
    </nav>
  );
}
