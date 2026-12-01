"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
    icon: <path d="M12 20s-7-4.4-9-9.2C1.8 7.6 3.7 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.3 0 5.2 3.1 4 6.3-2 4.8-9 9.2-9 9.2z" />,
  },
  {
    href: "/cart",
    label: "Cart",
    icon: (
      <>
        <path d="M2 3h3l2.4 12.2a1 1 0 001 .8h9.2a1 1 0 001-.8L20 7H6" />
        <circle cx="9" cy="20" r="1.3" />
        <circle cx="17" cy="20" r="1.3" />
      </>
    ),
  },
  {
    href: "/account",
    label: "Account",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
      </>
    ),
  },
];

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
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
      className={`flex items-center rounded bg-[#F5F5F5] py-[7px] pl-5 pr-3 ${className}`}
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

export default function AuthHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (href) =>
    `border-b pb-1 transition-colors ${
      pathname === href ? "border-black/50" : "border-transparent hover:border-black/30"
    }`;

  return (
    <header className="border-b border-black/30">
      <div className="mx-auto flex max-w-[1170px] items-center justify-between gap-6 px-4 py-4 md:pb-4 md:pt-10">
        <Link href="/" className="font-[family-name:var(--font-inter)] text-2xl font-bold tracking-wider">
          Exclusive
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-12 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <SearchBox className="hidden w-[243px] lg:flex" />
          <ul className="flex items-center gap-3" aria-label="Account actions">
            {iconLinks.map((iconLink) => (
              <li key={iconLink.href}>
                <Link
                  href={iconLink.href}
                  aria-label={iconLink.label}
                  className="block p-1 transition-opacity hover:opacity-70"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {iconLink.icon}
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>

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

      {/* Mobile / tablet menu */}
      {open && (
        <div className="border-t border-black/10 px-4 pb-5 md:hidden">
          <nav className="flex flex-col gap-4 py-4" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`w-fit ${linkClass(l.href)}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <SearchBox className="flex" />
        </div>
      )}

      {/* Tablet search (md only, since lg shows it inline) */}
      <div className="hidden px-4 pb-4 md:block lg:hidden">
        <SearchBox className="ml-auto flex w-[243px]" />
      </div>
    </header>
  );
}
