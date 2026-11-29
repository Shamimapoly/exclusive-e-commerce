import Link from "next/link";

export default function NotFoundContent() {
  return (
    <main className="mx-auto flex w-full max-w-[1170px] flex-1 flex-col px-4 pb-16 pt-10 md:pb-20 md:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-black/50">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <span className="text-black">404 Error</span>
      </nav>

      <section className="flex flex-1 flex-col items-center justify-center py-20 text-center">
        <h1 className="text-5xl font-medium tracking-wide sm:text-6xl md:text-[72px]">
          404 Not Found
        </h1>
        <p className="mt-6 text-sm text-black/80">
          The page you visited was not found. You may go to the home page.
        </p>
        <Link
          href="/"
          className="mt-12 inline-flex h-12 items-center justify-center rounded bg-[#DB4444] px-8 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a]"
        >
          Back to home page
        </Link>
      </section>
    </main>
  );
}
