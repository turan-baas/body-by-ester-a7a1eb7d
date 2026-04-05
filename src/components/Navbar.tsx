"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#anasayfa", label: "Ana Sayfa" },
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 shadow-lg backdrop-blur-[12px]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        <a
          href="#anasayfa"
          className="font-[var(--font-playfair)] text-2xl font-bold tracking-tight"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          <span className="text-[var(--color-accent)]">Body</span>{" "}
          <span className={scrolled ? "text-[var(--color-primary)]" : "text-white"}>
            By Ester
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link-hover text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-[var(--color-primary)]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#iletisim"
            className="bg-[var(--color-accent)] text-[var(--color-primary)] text-[0.8rem] uppercase tracking-[0.15em] font-medium rounded-full px-7 py-2.5 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
          >
            İletişim
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center z-50"
          aria-label="Menü"
        >
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? "rotate-45 translate-y-[1px] bg-white"
                : scrolled
                ? "bg-[var(--color-primary)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] mt-[6px] transition-all duration-300 ${
              menuOpen
                ? "-rotate-45 -translate-y-[7px] bg-white"
                : scrolled
                ? "bg-[var(--color-primary)]"
                : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-[var(--color-primary)]/95 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-white text-2xl font-medium tracking-wide py-4 transition-all duration-500"
            style={{
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              transitionDelay: menuOpen ? `${i * 100 + 200}ms` : "0ms",
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#iletisim"
          onClick={() => setMenuOpen(false)}
          className="mt-8 bg-[var(--color-accent)] text-[var(--color-primary)] text-sm uppercase tracking-[0.15em] font-medium rounded-full px-10 py-4 transition-all duration-500"
          style={{
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            transitionDelay: menuOpen ? "700ms" : "0ms",
          }}
        >
          İletişim
        </a>
      </div>
    </header>
  );
}
