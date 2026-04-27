"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

interface HeaderProps {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
}

export default function Header({ user }: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScroll = useRef(0);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setVisible(current < lastScroll.current || current < 50);
      lastScroll.current = current;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Explore" },
    { href: "/apps", label: "Apps" },
    { href: "/developers", label: "Developers" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 bg-white border-b border-gray-200 transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link
          href="/"
          className="text-2xl no-underline text-black"
          style={{ fontFamily: "var(--font-logo)" }}
        >
          Craftly Internet
        </Link>

        <button
          className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-gray-800 transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-gray-800 transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-gray-800 transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>

        <div
          ref={menuRef}
          className={`md:flex items-center gap-6 ${
            menuOpen
              ? "flex flex-col absolute top-16 left-0 right-0 bg-white border-b border-gray-200 p-4 shadow-lg"
              : "hidden"
          }`}
        >
          <nav className="flex md:flex-row flex-col items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm no-underline transition-colors ${
                  pathname === link.href
                    ? "text-black font-bold border-b-2 border-black pb-0.5"
                    : "text-gray-600 hover:text-black"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:ml-4">
            {user ? (
              <>
                <Link
                  href="/notifications"
                  className="btn btn-outline !p-2"
                  title="Notifications"
                >
                  <i className="fa-regular fa-bell" />
                </Link>
                <Link
                  href="/messages"
                  className="btn btn-outline !p-2"
                  title="Messages"
                >
                  <i className="fa-regular fa-envelope" />
                </Link>
                <Link
                  href="/settings"
                  className="btn btn-outline !p-2"
                  title="Settings"
                >
                  <i className="fa-solid fa-gear" />
                </Link>
                <Link href="/profile" className="btn btn-dark text-xs">
                  My Profile
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className="btn btn-outline text-xs">
                  Login
                </Link>
                <Link href="/register" className="btn btn-dark text-xs">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
