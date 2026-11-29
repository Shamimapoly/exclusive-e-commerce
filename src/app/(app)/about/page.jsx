import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "About Us | Exclusive" };

const stats = [
  { value: "10.5k", label: "Sellers active on our site", icon: "store" },
  { value: "33k", label: "Monthly product sales", icon: "sales", featured: true },
  { value: "45.5k", label: "Customers active on our site", icon: "bag" },
  { value: "25k", label: "Annual gross sales", icon: "money" },
];

const team = [
  { name: "Our Founder", role: "Founder & Chairwoman", initials: "F", tone: "#D8A27D", hair: "#33251F", jacket: "#54728A" },
  { name: "Managing Director", role: "Managing Director", initials: "M", tone: "#F0C5A6", hair: "#3A2924", jacket: "#292929" },
  { name: "Product Designer", role: "Product Designer", initials: "D", tone: "#C58F6D", hair: "#30251F", jacket: "#455262" },
];

const services = [
  {
    title: "FREE AND FAST DELIVERY",
    description: "Free delivery for all orders over $140",
    icon: "delivery",
  },
  {
    title: "24/7 CUSTOMER SERVICE",
    description: "Friendly 24/7 customer support",
    icon: "support",
  },
  {
    title: "MONEY BACK GUARANTEE",
    description: "We return money within 30 days",
    icon: "guarantee",
  },
];

function Icon({ type, className = "" }) {
  const paths = {
    store: (
      <>
        <path d="M4 10v10h16V10M3 10l2-6h14l2 6" />
        <path d="M3 10a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0M9 20v-6h6v6" />
      </>
    ),
    sales: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15 8.5c-.6-.7-1.6-1-3-1-1.7 0-2.7.8-2.7 2s1 1.8 2.7 2.2 2.7 1 2.7 2.2-1.1 2.1-2.9 2.1c-1.2 0-2.3-.4-3-1.2M12 5.5v13" />
      </>
    ),
    bag: (
      <>
        <rect x="4" y="7" width="16" height="14" rx="2" />
        <path d="M9 7V5a3 3 0 016 0v2M12 11v6" />
      </>
    ),
    money: (
      <>
        <path d="M7 7c0-2 2-4 5-4s5 2 5 4l3 2-2 12H6L4 9l3-2z" />
        <path d="M9 12c.5-.7 1.2-1 2.5-1 1.5 0 2.5.7 2.5 1.6s-.8 1.4-2.5 1.8-2.5.9-2.5 1.8 1 1.7 2.7 1.7c1.2 0 2.2-.4 2.8-1" />
      </>
    ),
    delivery: (
      <>
        <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
        <circle cx="7.5" cy="19" r="1.5" />
        <circle cx="18" cy="19" r="1.5" />
      </>
    ),
    support: (
      <>
        <path d="M4 13v-2a8 8 0 0116 0v2" />
        <rect x="3" y="12" width="4" height="7" rx="2" />
        <rect x="17" y="12" width="4" height="7" rx="2" />
        <path d="M17 19a5 5 0 01-5 3h-2" />
      </>
    ),
    guarantee: (
      <>
        <path d="M12 3 20 6v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3z" />
        <path d="m8.5 12 2.3 2.3 4.8-5" />
      </>
    ),
    twitter: <path d="M22 5.9a8 8 0 01-2.3.6 4 4 0 001.8-2.2 8 8 0 01-2.6 1 4 4 0 00-6.9 3.7A11.5 11.5 0 013 4.8a4 4 0 001.2 5.4 4 4 0 01-1.8-.5 4 4 0 003.2 4 4 4 0 01-1.8.1 4 4 0 003.8 2.8A8 8 0 012 18.2 11.4 11.4 0 008.2 20c7.5 0 11.7-6.4 11.4-12.1A8 8 0 0022 5.9z" />,
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
      </>
    ),
    linkedin: (
      <>
        <path d="M6 9v10M6 5.5v.01M10 19v-6a3 3 0 016 0v6M10 9v10" />
      </>
    ),
  };

  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  );
}

function TeamPortrait({ member }) {
  return (
    <div className="aspect-[.86/1] overflow-hidden bg-[#F5F5F5]">
      <svg
        viewBox="0 0 280 326"
        className="h-full w-full"
        role="img"
        aria-label={`${member.name} portrait illustration`}
      >
        <rect width="280" height="326" fill="#F5F5F5" />
        <path
          d="M37 326c4-63 42-96 103-96s99 33 103 96H37z"
          fill={member.jacket}
        />
        <path d="M117 195h46v53h-46z" fill={member.tone} />
        <ellipse cx="140" cy="127" rx="53" ry="66" fill={member.tone} />
        <path
          d="M87 126c-3-50 19-82 57-82 39 0 58 31 52 82-8-10-12-24-14-38-17 13-43 19-91 17-1 9-2 15-4 21z"
          fill={member.hair}
        />
        <path
          d="M108 142c4 3 8 3 12 0m40 0c4 3 8 3 12 0m-34 25c7 5 15 5 22 0"
          fill="none"
          stroke="#563C32"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="m117 236 23 30 23-30" fill="#fff" />
        <path d="m136 267 4 59 5-59-5-9z" fill="#DB4444" />
      </svg>
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="mt-3 flex items-center gap-3 text-black/80">
      <Icon type="twitter" className="h-4 w-4" />
      <Icon type="instagram" className="h-4 w-4" />
      <Icon type="linkedin" className="h-4 w-4" />
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 pb-20 pt-10 md:pt-12">
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-black/50">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <span className="text-black">About</span>
      </nav>

      <section className="grid items-center gap-8 md:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div className="max-w-[450px]">
          <h1 className="text-4xl font-semibold tracking-wide sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-6 text-sm leading-6">
            Launched in 2015, Exclusive is South Asia&apos;s premier online
            shopping marketplace, with an active presence in Bangladesh. We
            bring together trusted sellers, popular brands and customers across
            the region.
          </p>
          <p className="mt-5 text-sm leading-6">
            With more than one million products to explore, Exclusive offers a
            diverse assortment across categories, supported by tailored
            marketing, data and service solutions.
          </p>
        </div>

        <div className="relative aspect-[1.35/1] overflow-hidden rounded-sm bg-[#F5F5F5]">
          <Image
            src="/images/signUp.jpg"
            alt="A shopping cart, smartphone, and shopping bags"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section
        aria-label="Exclusive in numbers"
        className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 md:grid-cols-4 md:gap-6"
      >
        {stats.map((stat) => (
          <article
            key={stat.label}
            className={`flex min-h-[150px] flex-col items-center justify-center border border-black/20 px-3 py-5 text-center transition-colors ${
              stat.featured
                ? "border-[#DB4444] bg-[#DB4444] text-white shadow-md"
                : "bg-white hover:border-[#DB4444]"
            }`}
          >
            <span
              className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full ${
                stat.featured ? "bg-white/25" : "bg-black/10"
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full ${
                  stat.featured ? "bg-white text-[#DB4444]" : "bg-black text-white"
                }`}
              >
                <Icon type={stat.icon} className="h-5 w-5" />
              </span>
            </span>
            <strong className="text-2xl font-semibold">{stat.value}</strong>
            <span
              className={`mt-1 text-xs ${
                stat.featured ? "text-white/90" : "text-black/80"
              }`}
            >
              {stat.label}
            </span>
          </article>
        ))}
      </section>

      <section aria-label="Our team" className="mt-16 sm:mt-20">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          {team.map((member) => (
            <article key={member.name}>
              <TeamPortrait member={member} />
              <h2 className="mt-4 text-2xl font-medium tracking-wide">
                {member.name}
              </h2>
              <p className="mt-1 text-sm text-black/70">{member.role}</p>
              <SocialLinks />
            </article>
          ))}
        </div>
        <div className="mt-7 flex justify-center gap-2" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((dot) => (
            <span
              key={dot}
              className={`h-2 w-2 rounded-full ${
                dot === 2 ? "bg-[#DB4444]" : "bg-black/25"
              }`}
            />
          ))}
        </div>
      </section>

      <section
        aria-label="Our customer promises"
        className="mx-auto mt-20 grid max-w-[980px] gap-12 md:grid-cols-3 md:gap-6"
      >
        {services.map((service) => (
          <article
            key={service.title}
            className="flex flex-col items-center text-center"
          >
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-black/10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                <Icon type={service.icon} className="h-6 w-6" />
              </span>
            </span>
            <h2 className="text-sm font-semibold">{service.title}</h2>
            <p className="mt-2 text-xs text-black/70">{service.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
