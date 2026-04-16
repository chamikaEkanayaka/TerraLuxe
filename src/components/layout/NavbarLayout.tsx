"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function HouseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M11.47 3.84a.75.75 0 0 1 1.06 0l8.5 8.5a.75.75 0 1 1-1.06 1.06L19 12.69V20a2 2 0 0 1-2 2h-4a1 1 0 0 1-1-1v-4h-2v4a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2v-7.31l-.97.97a.75.75 0 0 1-1.06-1.06l8.5-8.5Z" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.75}
      stroke="currentColor"
      aria-hidden
    >
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.75}
      stroke="currentColor"
      aria-hidden
    >
      <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function NavbarLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /** Home hero only: transparent + white text until scroll. All other pages use solid bar so text is readable on light backgrounds. */
  const showSolidNav =
    pathname !== "/" || scrolled || mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navText =
    "transition-colors duration-300 ease-out text-white hover:text-white/95";
  const navTextScrolled =
    "transition-colors duration-300 ease-out text-zinc-100 hover:text-white";

  const barClass = showSolidNav
    ? "bg-[#1C1C1E]/95 backdrop-blur-md shadow-sm shadow-black/10"
    : "bg-transparent";

  const linkBase =
    "text-sm font-medium tracking-wide transition-colors duration-300 ease-out underline-offset-[10px] decoration-2 hover:underline decoration-[#C1714F]";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-500 ease-out ${barClass}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:gap-8 md:px-8 lg:px-10">
          <Link
            href="/"
            className={`group flex shrink-0 items-center gap-2.5 ${showSolidNav ? navTextScrolled : navText}`}
          >
            <HouseIcon className="h-4 w-4 shrink-0 text-[#C1714F]" />
            <span className="font-serif text-lg font-semibold tracking-tight md:text-xl">
              Terra Luxe
            </span>
          </Link>

          <nav
            className={`hidden flex-1 justify-center md:flex ${showSolidNav ? navTextScrolled : navText}`}
            aria-label="Primary"
          >
            <ul className="flex items-center gap-8 lg:gap-10">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkBase}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden shrink-0 items-center gap-2.5 md:flex md:gap-3">
            <Link
              href="/list-property"
              className={`inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ease-out ${
                showSolidNav
                  ? "border-white/45 text-white hover:border-white/70 hover:bg-white/10"
                  : "border-white/60 text-white hover:border-white hover:bg-white/10"
              }`}
            >
              List Property
            </Link>
            <Link
              href="/consultation"
              className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full bg-[#C1714F] px-4 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#a85d3f]"
            >
              Book Consultation
            </Link>
          </div>

          <button
            type="button"
            className={`inline-flex rounded-full p-2 md:hidden ${showSolidNav ? navTextScrolled : navText}`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <MenuIcon className="h-6 w-6" />
            )}
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`fixed inset-0 z-40 flex flex-col bg-[#1C1C1E] pt-24 transition-[visibility,opacity] duration-300 ease-out md:hidden ${
          mobileOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav
          className="flex flex-1 flex-col px-8 pb-10"
          aria-label="Mobile primary"
        >
          <ul className="flex flex-1 flex-col justify-center gap-0 text-center">
            {NAV.map((item, i) => (
              <li
                key={item.href}
                className={
                  i > 0 ? "border-t border-[#C1714F]/35" : ""
                }
              >
                <Link
                  href={item.href}
                  className="block py-6 font-serif text-3xl font-medium tracking-tight text-white/95 transition-colors hover:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-4 border-t border-[#C1714F]/25 pt-8">
            <Link
              href="/list-property"
              className="rounded-full border border-white/35 py-3.5 text-center text-sm font-medium text-white transition-colors hover:border-white/60 hover:bg-white/5"
              onClick={() => setMobileOpen(false)}
            >
              List Property
            </Link>
            <Link
              href="/consultation"
              className="rounded-full bg-[#C1714F] py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#a85d3f]"
              onClick={() => setMobileOpen(false)}
            >
              Book Consultation
            </Link>
          </div>
        </nav>
      </div>

      {children}
    </>
  );
}
