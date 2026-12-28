"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";

const REGISTER_URL = "/register/academy";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/rated-players", label: "Rated Players" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
] as const;

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y < 60) {
            setHidden(false);
          } else if (y > lastScrollY.current + 5) {
            setHidden(true);
          } else if (y < lastScrollY.current - 5) {
            setHidden(false);
          }
          lastScrollY.current = y;
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/#contact") return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 bg-chess-900 shadow-[0_2px_18px_rgb(0_0_0/0.25)] transition-transform duration-300"
        style={{ transform: hidden && !open ? "translateY(-100%)" : "none" }}
      >
        <nav className="wrap h-[4.5rem] flex items-center justify-between gap-6" aria-label="Main">
          <Link href="/" className="flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
            <Image src="/images/logo-mark.jpg" alt="" width={44} height={44} className="w-11 h-11 rounded-full" priority />
            <span className="font-heading font-bold leading-[1.1]">
              Magical Knight
              <span className="block text-chess-accent">Chess Academy</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`py-2 font-heading font-semibold text-lg uppercase border-b-[3px] transition-colors ${
                  isActive(link.href)
                    ? "border-chess-accent text-chess-accent"
                    : "border-transparent text-slate-200 hover:text-chess-accent"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link href={REGISTER_URL} className="btn btn-main !hidden sm:!inline-flex !min-h-11 !px-5">
              Register
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden w-11 h-11 -mr-2 text-chess-100"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <i className={`fas text-2xl ${open ? "fa-times" : "fa-bars"}`}></i>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 z-40 bg-chess-900 pt-28 px-5 overflow-y-auto transition-all duration-300 ${
          open ? "mobile-menu-open" : "mobile-menu-closed"
        }`}
      >
        <ul className="font-heading text-3xl font-bold uppercase">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-b border-chess-700">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`block py-4 ${isActive(link.href) ? "text-chess-accent" : "text-chess-100"}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={REGISTER_URL} onClick={() => setOpen(false)} className="btn btn-main w-full mt-8">
          Register for 2027
        </Link>
      </div>
    </>
  );
}
