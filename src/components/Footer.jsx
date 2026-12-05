"use client";

import { useState } from "react";
import Link from "next/link";

const account = [
  { label: "My Account", href: "/account" },
  { label: "Login / Register", href: "/signup" },
  { label: "Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Shop", href: "/product" },
];

const quickLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms Of Use", href: "/terms" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  {
    name: "Facebook",
    href: "#",
    path: <path d="M14 8h3V4h-3a4 4 0 00-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z" />,
  },
  {
    name: "Twitter",
    href: "#",
    path: <path d="M22 5.9a8 8 0 01-2.3.6 4 4 0 001.8-2.2 8 8 0 01-2.6 1 4 4 0 00-6.9 3.7A11.5 11.5 0 013 4.8a4 4 0 001.2 5.4 4 4 0 01-1.8-.5 4 4 0 003.2 4 4 4 0 01-1.8.1 4 4 0 003.8 2.8A8 8 0 012 18.2 11.4 11.4 0 008.2 20c7.5 0 11.7-6.4 11.4-12.1A8 8 0 0022 5.9z" />,
  },
  {
    name: "Instagram",
    href: "#",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    path: (
      <>
        <path d="M6 9v10M6 5.5v.01M10 19v-6a3 3 0 016 0v6M10 9v10" />
      </>
    ),
  },
];

const headingClass = "mb-4 text-base font-medium sm:mb-6 sm:text-xl";
const linkClass = "block py-1 text-xs opacity-90 transition-opacity hover:opacity-100 hover:underline sm:text-base";

function AppQrCode() {
  const modules = Array.from({ length: 21 }, (_, y) =>
    Array.from({ length: 21 }, (_, x) => {
      const finders = [
        [0, 0],
        [14, 0],
        [0, 14],
      ];

      for (const [left, top] of finders) {
        const localX = x - left;
        const localY = y - top;
        if (localX >= 0 && localX < 7 && localY >= 0 && localY < 7) {
          return (
            localX === 0 ||
            localX === 6 ||
            localY === 0 ||
            localY === 6 ||
            (localX >= 2 &&
              localX <= 4 &&
              localY >= 2 &&
              localY <= 4)
          );
        }
      }

      return (x * 7 + y * 11 + x * y) % 5 < 2;
    }),
  );

  return (
    <svg
      viewBox="0 0 21 21"
      className="h-20 w-20 shrink-0 border border-white bg-white p-1"
      role="img"
      aria-label="Decorative app download QR code"
    >
      {modules.flatMap((row, y) =>
        row.map(
          (filled, x) =>
            filled && (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="1"
                height="1"
                fill="#000"
              />
            ),
        ),
      )}
    </svg>
  );
}

function DownloadBadge({ store }) {
  const isPlayStore = store === "Google Play";

  return (
    <div
      aria-label={store}
      className="flex h-[34px] w-[106px] items-center gap-2 rounded border border-white/70 px-2"
    >
      {isPlayStore ? (
        <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 3.5v17l9-8.5z" fill="#34A853" />
          <path d="m13 12 4.5-4.2L20 9.2 14 12l6 2.8-2.5 1.4z" fill="#4285F4" />
          <path d="m4 3.5 13.5 4.3L13 12z" fill="#FBBC04" />
          <path d="M4 20.5 13 12l4.5 4.2z" fill="#EA4335" />
        </svg>
      ) : (
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m7 18 10-12M6 8l12 8M12 5v14" />
        </svg>
      )}
      <span className="min-w-0 leading-none">
        <span className="block text-[7px]">
          {isPlayStore ? "GET IT ON" : "Download on the"}
        </span>
        <span className="mt-1 block whitespace-nowrap text-[11px] font-medium">
          {store}
        </span>
      </span>
    </div>
  );
}

export default function Footer() {
  const [subscriptionNotice, setSubscriptionNotice] = useState("");

  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1170px] grid-cols-2 justify-items-stretch gap-x-5 gap-y-8 px-5 py-10 text-center sm:gap-x-8 sm:gap-y-10 sm:px-6 sm:py-12 sm:text-left lg:grid-cols-[1.1fr_1.1fr_.9fr_.9fr_1.1fr] lg:gap-8 lg:px-0 lg:pb-10 lg:pt-20">
        {/* Subscribe */}
        <section className="w-full">
          <h2 className="font-[family-name:var(--font-geist-sans)] text-xl font-bold tracking-wider sm:text-2xl">
            Exclusive
          </h2>
          <h3 className="mb-4 mt-4 text-base font-medium sm:mb-6 sm:mt-6 sm:text-xl">Subscribe</h3>
          <p className="mb-3 text-xs sm:mb-4 sm:text-base">Get 10% off your first order</p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSubscriptionNotice(
                "Newsletter sign-up is not connected yet.",
              );
            }}
            className="mx-auto flex w-full max-w-[217px] items-center rounded border-[1.5px] border-white px-4 py-2.5 focus-within:ring-2 focus-within:ring-white/60 sm:mx-0 sm:py-3"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              aria-label="Email address"
              className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-white/40 sm:text-base"
            />
            <button type="submit" aria-label="Subscribe" className="shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 3L3 10.5l7 3 3 7L21 3z" />
                <path d="M10 13.5L21 3" />
              </svg>
            </button>
          </form>
          {subscriptionNotice && (
            <p role="status" aria-live="polite" className="mx-auto mt-2 max-w-[217px] text-[10px] text-white/70 sm:mx-0 sm:text-xs">
              {subscriptionNotice}
            </p>
          )}
        </section>

        {/* Support */}
        <section className="w-full">
          <h3 className={headingClass}>Support</h3>
          <address className="space-y-3 text-xs not-italic sm:space-y-4 sm:text-base">
            <p>
              111 Bijoy sarani, Dhaka,
              <br />
              DH 1515, Bangladesh.
            </p>
            <p>
              <a href="mailto:exclusive@gmail.com" className="hover:underline">
                exclusive@gmail.com
              </a>
            </p>
            <p>
              <a href="tel:+88015888889999" className="hover:underline">
                +88015-88888-9999
              </a>
            </p>
          </address>
        </section>

        {/* Account */}
        <nav aria-label="Account" className="w-full">
          <h3 className={headingClass}>Account</h3>
          <ul className="space-y-3">
            {account.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkClass}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Quick Link */}
        <nav aria-label="Quick links" className="w-full">
          <h3 className={headingClass}>Quick Link</h3>
          <ul className="space-y-3">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkClass}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Download App */}
        <section className="col-span-2 w-full justify-self-center text-center sm:text-center lg:col-span-1 lg:justify-self-stretch lg:text-left">
          <h3 className="mb-3 text-base font-medium sm:mb-4 sm:text-xl">Download App</h3>
          <p className="mb-2 text-[10px] font-medium text-white/70 sm:text-xs">Save $3 with App New User Only</p>
          <div className="flex items-center justify-center gap-2 lg:justify-start">
            <AppQrCode />
            <div className="flex flex-col gap-2">
              <DownloadBadge store="Google Play" />
              <DownloadBadge store="App Store" />
            </div>
          </div>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-4 sm:mt-6 sm:gap-6 lg:justify-start">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} aria-label={s.name} className="block p-1 opacity-90 hover:opacity-100">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true">
                    {s.path}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="border-t border-white/10 py-4">
        <p className="flex items-center justify-center gap-2 px-4 text-center text-[10px] text-white/30 sm:text-xs md:text-base">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M15 9.5a3.5 3.5 0 100 5" strokeLinecap="round" />
          </svg>
          Copyright Rimel 2022. All right reserved
        </p>
      </div>
    </footer>
  );
}
