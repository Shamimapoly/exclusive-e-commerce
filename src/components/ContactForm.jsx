"use client";

import { useState } from "react";

const inputClass =
  "h-[50px] min-w-0 rounded bg-[#F5F5F5] px-4 text-sm outline-none transition-shadow placeholder:text-black/40 focus:ring-2 focus:ring-[#DB4444]/40";

export default function ContactForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("Message sending is not connected to a contact service yet.");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded bg-white p-6 shadow-[0_1px_13px_rgba(0,0,0,0.05)] sm:p-8 lg:px-8 lg:pb-10 lg:pt-10"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <input
          type="text"
          name="name"
          autoComplete="name"
          required
          placeholder="Your Name *"
          aria-label="Your name"
          className={inputClass}
        />
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder="Your Email *"
          aria-label="Your email"
          className={inputClass}
        />
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          required
          placeholder="Your Phone *"
          aria-label="Your phone"
          className={inputClass}
        />
      </div>

      <textarea
        name="message"
        required
        placeholder="Your Message"
        aria-label="Your message"
        className="mt-6 min-h-[160px] w-full resize-none rounded bg-[#F5F5F5] px-4 py-3 text-sm outline-none transition-shadow placeholder:text-black/40 focus:ring-2 focus:ring-[#DB4444]/40 sm:mt-8 sm:min-h-[190px] lg:h-[208px] lg:min-h-[208px]"
      />

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center lg:mt-8">
        {notice ? (
          <p role="status" aria-live="polite" className="text-sm text-[#DB4444]">
            {notice}
          </p>
        ) : (
          <span />
        )}
        <button
          type="submit"
          className="h-14 w-full rounded bg-[#DB4444] px-8 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a] sm:w-[215px]"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}
