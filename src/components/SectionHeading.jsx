import Link from "next/link";

/**
 * Red tag + big title, with an optional action button on the right.
 * <SectionHeading label="This Month" title="Best Selling Products" action={{ label: "View All", href: "/shop" }} />
 */
export default function SectionHeading({ label, title, action }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="h-10 w-5 rounded-[4px] bg-[#DB4444]" aria-hidden="true" />
        <span className="text-base font-semibold leading-5 text-[#DB4444]">{label}</span>
      </div>

      <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-[family-name:var(--font-geist-sans)] text-2xl font-semibold leading-[48px] tracking-[0.04em] sm:text-4xl">
          {title}
        </h2>
        {action && (
          <Link
            href={action.href}
            className="flex h-11 w-full items-center justify-center rounded-[4px] bg-[#DB4444] px-8 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a] sm:w-[159px] sm:shrink-0 sm:px-0"
          >
            {action.label}
          </Link>
        )}
      </div>
    </div>
  );
}
