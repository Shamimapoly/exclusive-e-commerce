"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("Login is not connected to an account service yet.");
  }

  return (
    <div className="w-full max-w-[370px]">
      <h1 className="font-[family-name:var(--font-inter)] text-3xl font-medium tracking-wide sm:text-4xl">
        Log in to Exclusive
      </h1>
      <p className="mt-4 text-base text-black/80">Enter your details below</p>

      <form onSubmit={handleSubmit} className="mt-10 space-y-8">
        <label className="block">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="Email or Phone Number"
            className="w-full border-0 border-b border-black bg-transparent px-0 pb-3 text-base text-black outline-none placeholder:text-black focus:border-white"
          />
        </label>

        <label className="block">
          <span className="sr-only">Password</span>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
            placeholder="Password"
            className="w-full border-0 border-b border-black bg-transparent px-0 pb-3 text-base text-black outline-none placeholder:text-black focus:border-black"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            className="min-w-[140px] rounded bg-[#DB4444] px-8 py-4 text-base font-medium text-white transition-colors hover:bg-[#c23a3a]"
          >
            Log In
          </button>
          <a
            href="mailto:exclusive@gmail.com?subject=Password%20reset"
            className="text-sm text-[#DB4444] hover:underline"
          >
            Forgot Password?
          </a>
        </div>
      </form>

      {notice && (
        <p role="status" aria-live="polite" className="mt-5 text-sm text-white/70">
          {notice}
        </p>
      )}

      <p className="mt-10 text-sm text-white/70">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="ml-1 border-b border-white/50 pb-1 text-white hover:border-white"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
