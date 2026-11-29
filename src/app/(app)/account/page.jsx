import Link from "next/link";
import AccountProfileForm from "@/components/AccountProfileForm";

export const metadata = { title: "My Account | Exclusive" };

const accountSections = [
  {
    title: "Manage My Account",
    items: [
      { label: "My Profile", active: true },
      { label: "Address Book" },
      { label: "My Payment Options" },
    ],
  },
  {
    title: "My Orders",
    items: [{ label: "My Returns" }, { label: "My Cancellations" }],
  },
  {
    title: "My Wishlist",
    items: [],
  },
];

export default function AccountPage() {
  return (
    <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 pb-16 pt-10 md:pb-20 md:pt-12">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="text-sm text-black/50">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <span className="mx-3" aria-hidden="true">
            /
          </span>
          <span className="text-black">My Account</span>
        </nav>
        <p className="text-sm">
          Welcome! <span className="text-[#DB4444]">Md Rimel</span>
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-[190px_minmax(0,1fr)] lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
        <aside aria-label="Account navigation" className="space-y-6">
          {accountSections.map((section) => (
            <section key={section.title}>
              <h2 className="text-sm font-medium">{section.title}</h2>
              {section.items.length > 0 && (
                <ul className="mt-3 space-y-2 pl-5">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      {item.active ? (
                        <span
                          aria-current="page"
                          className="text-sm text-[#DB4444]"
                        >
                          {item.label}
                        </span>
                      ) : (
                        <span className="text-sm text-black/50">
                          {item.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </aside>

        <AccountProfileForm />
      </div>
    </main>
  );
}
