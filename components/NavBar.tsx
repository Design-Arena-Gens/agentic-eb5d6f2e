'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/content";

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handler = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition duration-500 ${
        isScrolled ? "nav-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-temple-gold">
        <Link
          href="#top"
          className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.6em]"
        >
          <span className="h-10 w-10 rounded-full border border-temple-gold/35 bg-temple-crimson/30 p-2 text-center text-2xl leading-none">ॐ</span>
          <span className="hidden md:block">Vadakkumpuram Vishnumaya</span>
        </Link>
        <nav className="hidden gap-6 text-[0.75rem] uppercase tracking-[0.45em] md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-temple-amber/80 transition hover:text-temple-amber"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#pooja"
          className="rounded-full border border-temple-gold/30 px-5 py-2 text-[0.65rem] uppercase tracking-[0.4em] text-temple-gold transition hover:border-temple-amber hover:text-temple-amber"
        >
          Book Pooja
        </Link>
      </div>
    </header>
  );
}
