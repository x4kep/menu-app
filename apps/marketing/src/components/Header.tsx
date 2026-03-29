"use client";
import { useState } from "react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-[var(--color-cream)]/90 backdrop-blur-md border-b border-[var(--color-latte)]">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-[var(--color-espresso)] flex items-center justify-center text-[var(--color-caramel)] font-bold text-sm tracking-tight">
            CV
          </span>
          <span className="text-xl font-bold tracking-tight text-[var(--color-espresso)]">
            CVET
          </span>
        </a>

        <nav className="hidden md:flex gap-8 text-sm font-medium text-[var(--color-mocha)]">
          <a href="#features" className="hover:text-[var(--color-espresso)] transition">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-[var(--color-espresso)] transition">
            How It Works
          </a>
          <a href="#pricing" className="hover:text-[var(--color-espresso)] transition">
            Pricing
          </a>
        </nav>

        <div className="hidden md:flex gap-3 items-center">
          <a
            href="/login"
            className="px-5 py-2 text-sm font-medium text-[var(--color-espresso)] hover:text-[var(--color-caramel)] transition"
          >
            Log in
          </a>
          <a
            href="/signup"
            className="px-5 py-2.5 text-sm font-medium bg-[var(--color-espresso)] hover:bg-[var(--color-dark)] text-[var(--color-cream)] rounded-full transition"
          >
            Get Started Free
          </a>
        </div>

        <button
          className="md:hidden p-2 text-[var(--color-espresso)]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[var(--color-cream)] border-t border-[var(--color-latte)] px-6 py-6 space-y-4">
          <a href="#features" className="block text-sm font-medium text-[var(--color-espresso)]">
            Features
          </a>
          <a href="#how-it-works" className="block text-sm font-medium text-[var(--color-espresso)]">
            How It Works
          </a>
          <a href="#pricing" className="block text-sm font-medium text-[var(--color-espresso)]">
            Pricing
          </a>
          <hr className="border-[var(--color-latte)]" />
          <a href="/login" className="block text-sm font-medium text-[var(--color-mocha)]">
            Log in
          </a>
          <a
            href="/signup"
            className="block text-center py-3 text-sm font-medium bg-[var(--color-espresso)] text-[var(--color-cream)] rounded-full"
          >
            Get Started Free
          </a>
        </div>
      )}
    </header>
  );
}
