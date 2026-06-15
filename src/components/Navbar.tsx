"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Flower2 } from "lucide-react";

const links = [
  { href: "/", label: "Naslovnica" },
  { href: "/o-nama", label: "O nama" },
  { href: "/ponuda", label: "Ponuda" },
  { href: "/galerija", label: "Galerija" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-rose-100 shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Flower2 className="w-7 h-7 text-rose-500 group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-[family-name:var(--font-playfair)] text-xl font-bold text-green-800">
            OPG Pavlović
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-rose-500 ${
                  pathname === href
                    ? "text-rose-500 border-b-2 border-rose-400 pb-0.5"
                    : "text-gray-700"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA button desktop */}
        <Link
          href="/kontakt"
          className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold transition-colors duration-200 shadow-sm"
        >
          Kontaktirajte nas
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700 hover:text-rose-500 transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-rose-100 px-4 pb-4">
          <ul className="flex flex-col gap-3 pt-3">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`block py-2 text-base font-medium transition-colors ${
                    pathname === href ? "text-rose-500" : "text-gray-700"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
