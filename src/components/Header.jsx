"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DataContext } from "@/context/DataContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
  { href: "/signup", label: "Sign Up" },
];

const iconLinks = [
  {
    href: "/wishlist",
    label: "Wishlist",
    icon: <path d="M5.75 0.75C2.989 0.75 0.75 2.966 0.75 5.7C0.75 7.907 1.625 13.145 10.238 18.44C10.3923 18.5339 10.5694 18.5835 10.75 18.5835C10.9306 18.5835 11.1077 18.5339 11.262 18.44C19.875 13.145 20.75 7.907 20.75 5.7C20.75 2.966 18.511 0.75 15.75 0.75C12.989 0.75 10.75 3.75 10.75 3.75C10.75 3.75 8.511 0.75 5.75 0.75Z" />,
  },
  {
    href: "/cart",
    label: "Cart",
    icon: (
      <>
        <path d="M12 26C12 26.5523 11.5523 27 11 27C10.4477 27 10 26.5523 10 26C10 25.4477 10.4477 25 11 25C11.5523 25 12 25.4477 12 26Z" />
        <path d="M26 26C26 26.5523 25.5523 27 25 27C24.4477 27 24 26.5523 24 26C24 25.4477 24.4477 25 25 25C25.5523 25 26 25.4477 26 26Z" />
        <path d="M3 5H7L10 22H26" />
        <path d="M10 16.6667H25.59C25.7056 16.6667 25.8177 16.6267 25.9072 16.5535C25.9966 16.4802 26.0579 16.3782 26.0806 16.2648L27.8806 7.26479C27.8951 7.19222 27.8934 7.11733 27.8755 7.04552C27.8575 6.97371 27.8239 6.90678 27.7769 6.84956C27.73 6.79234 27.6709 6.74625 27.604 6.71462C27.5371 6.68299 27.464 6.66661 27.39 6.66666H8" />
      </>
    ),
  },
  {
    href: "/account",
    label: "Account",
    icon: (
      <>
        <path d="M24 27V24.3333C24 22.9188 23.5224 21.5623 22.6722 20.5621C21.8221 19.5619 20.669 19 19.4667 19H11.5333C10.331 19 9.17795 19.5619 8.32778 20.5621C7.47762 21.5623 7 22.9188 7 24.3333V27" />
        <path d="M21 9.5C21 11.9853 18.9853 14 16.5 14C14.0147 14 12 11.9853 12 9.5C12 7.01472 14.0147 5 16.5 5C18.9853 5 21 7.01472 21 9.5Z" />
      </>
    ),
  },
];

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

function SearchBox({ className = "" }) {
  return (
    <form
      role="search"
      onSubmit={(e) => e.preventDefault()}
      className={`h-[38px] items-center rounded bg-[#F5F5F5] pl-5 pr-4 ${className}`}
    >
      <input
        type="search"
        placeholder="What are you looking for?"
        aria-label="Search"
        className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-black/50"
      />
      <button type="submit" aria-label="Search" className="shrink-0">
        <SearchIcon />
      </button>
    </form>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { cartItems } = useContext(DataContext);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const linkClass = (href) =>
    `border-b pb-1 transition-colors ${
      pathname === href ? "border-black/50" : "border-transparent hover:border-black/30"
    }`;

  return (
    <header className="border-b border-black/30">
      <div className="mx-auto flex max-w-[1170px] items-center justify-between gap-4 px-4 py-4 md:py-5">
        <Link href="/" className="font-[family-name:var(--font-geist-sans)] text-xl font-bold tracking-wider">
          Exclusive
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 text-sm md:flex xl:gap-12" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 lg:gap-6">
          <SearchBox className="hidden w-[244px] lg:flex" />

          {/* Wishlist, cart, account */}
          <ul className="flex items-center gap-3 sm:gap-4">
            {iconLinks.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  aria-label={i.href === "/cart" ? `${i.label}, ${cartCount} items` : i.label}
                  className="relative block p-1 transition-opacity hover:opacity-70"
                >
                  {i.href === "/cart" && cartCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[#DB4444] px-1 text-[8px] text-white sm:h-4 sm:min-w-4 sm:text-[10px]">
                      {cartCount}
                    </span>
                  )}
                  <svg
                    width={i.href === "/wishlist" ? "22" : "32"}
                    height={i.href === "/wishlist" ? "20" : "32"}
                    viewBox={i.href === "/wishlist" ? "0 0 22 20" : i.href === "/account" || i.href === "/cart" ? "0 0 32 32" : "0 0 24 24"}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={i.href === "/account" || i.href === "/cart" || i.href === "/wishlist" ? "1.5" : "1.6"}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={
                      i.href === "/wishlist"
                        ? "h-[16px] w-[18px] sm:h-[18px] sm:w-[20px] lg:h-5 lg:w-[22px]"
                        : "h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8"
                    }
                    aria-hidden="true"
                  >
                    {i.icon}
                  </svg>
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile toggle */}
          <button
            type="button"
            className="p-1 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-black/10 px-4 pb-5 md:hidden">
          <nav className="flex flex-col gap-4 py-4" aria-label="Mobile">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`w-fit ${linkClass(l.href)}`}>
                {l.label}
              </Link>
            ))}
          </nav>
          <SearchBox className="flex" />
        </div>
      )}

      {/* Tablet search row (lg shows it inline) */}
      <div className="hidden px-4 pb-4 md:block lg:hidden">
        <SearchBox className="ml-auto flex w-[244px]" />
      </div>
    </header>
  );
}