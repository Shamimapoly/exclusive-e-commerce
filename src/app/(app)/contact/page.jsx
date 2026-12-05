import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | Exclusive" };

function ContactIcon({ type }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DB4444] text-white">
      {type === "phone" ? (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.4 19.4 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 2 .7 2.9a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.2-1.3a2 2 0 012.1-.5c.9.3 1.9.6 2.9.7a2 2 0 011.8 2.1z" />
        </svg>
      ) : (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      )}
    </span>
  );
}

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 pb-16 pt-10 md:pb-20 md:pt-12 lg:px-0">
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-black/50">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <span className="text-black">Contact</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-[280px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-[30px]">
        <aside className="rounded bg-white p-6 shadow-[0_1px_13px_rgba(0,0,0,0.05)] sm:p-8 lg:px-9 lg:py-10">
          <section>
            <div className="mb-5 flex items-center gap-4 lg:mb-6">
              <ContactIcon type="phone" />
              <h1 className="text-base font-medium">Call To Us</h1>
            </div>
            <p className="text-sm leading-6">
              We are available 24/7, 7 days a week.
            </p>
            <p className="mt-3 text-sm">
              Phone:{" "}
              <a href="tel:+8801611112222" className="hover:underline">
                +8801611112222
              </a>
            </p>
          </section>

          <hr className="my-6 border-black/30 lg:my-8" />

          <section>
            <div className="mb-5 flex items-center gap-4 lg:mb-6">
              <ContactIcon type="email" />
              <h2 className="text-base font-medium">Write To Us</h2>
            </div>
            <p className="text-sm leading-5">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="mt-3 text-sm lg:mt-5">
              Emails:{" "}
              <a
                href="mailto:customer@exclusive.com"
                className="break-all hover:underline"
              >
                customer@exclusive.com
              </a>
            </p>
            <p className="mt-2 text-sm lg:mt-4">
              Emails:{" "}
              <a
                href="mailto:support@exclusive.com"
                className="break-all hover:underline"
              >
                support@exclusive.com
              </a>
            </p>
          </section>
        </aside>

        <ContactForm />
      </div>
    </main>
  );
}
