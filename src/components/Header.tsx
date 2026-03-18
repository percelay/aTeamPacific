"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg/90 backdrop-blur-md border-b border-border-light">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 shrink-0">
            <Image
              src="/images/logo.png"
              alt="A Team Pacific Roofing, Inc."
              width={180}
              height={48}
              className="h-12 w-auto"
              priority
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-text-muted rounded-lg transition-colors duration-200 hover:text-text-main hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-4 inline-flex items-center px-6 py-2.5 text-sm font-semibold text-white bg-primary rounded-xl transition-all duration-200 hover:bg-primary-hover hover:-translate-y-0.5 shadow-sm hover:shadow-md"
            >
              Get a Quote
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-text-muted hover:text-text-main hover:bg-surface transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="px-6 pb-6 space-y-1 bg-bg border-t border-border-light">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-base font-medium text-text-muted rounded-xl transition-colors duration-200 hover:text-text-main hover:bg-surface"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block text-center mt-3 px-6 py-3 text-base font-semibold text-white bg-primary rounded-xl transition-all duration-200 hover:bg-primary-hover"
          >
            Get a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
