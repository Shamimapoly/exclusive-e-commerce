import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import BestSellingProducts from "@/components/BestSellingProducts";
import ApiProductGrid from "@/components/ApiProductGrid";
import ApiFeaturedTiles from "@/components/ApiFeaturedTiles";
import ApiCategoryNavigation from "@/components/ApiCategoryNavigation";
import ApiHeroVisual from "@/components/ApiHeroVisual";
import FlashCountdown from "@/components/FlashCountdown";
import CarouselControls from "@/components/CarouselControls";

const browseCategories = [
  { name: "Phones", icon: "phone" },
  { name: "Computers", icon: "computer" },
  { name: "SmartWatch", icon: "watch" },
  { name: "Camera", icon: "camera", active: true },
  { name: "HeadPhones", icon: "headphones" },
  { name: "Gaming", icon: "gaming" },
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

function CategoryIcon({ type }) {
  const icons = {
    phone: (
      <>
        <rect x="7" y="2.5" width="10" height="19" rx="1.5" />
        <path d="M10 5h4M11 18.5h2" />
      </>
    ),
    computer: (
      <>
        <rect x="2.5" y="4" width="19" height="13" rx="1.5" />
        <path d="M8 21h8m-4-4v4" />
      </>
    ),
    watch: (
      <>
        <rect x="7" y="6" width="10" height="12" rx="3" />
        <path d="m9 2 1 4m5-4-1 4m-5 12-1 4m5-4 1 4M12 9v3l2 1" />
      </>
    ),
    camera: (
      <>
        <path d="M3 7h4l2-2h6l2 2h4v13H3z" />
        <circle cx="12" cy="13" r="4" />
      </>
    ),
    headphones: (
      <>
        <path d="M3 13v-2a9 9 0 0118 0v2" />
        <rect x="2.5" y="12" width="4" height="8" rx="2" />
        <rect x="17.5" y="12" width="4" height="8" rx="2" />
      </>
    ),
    gaming: (
      <>
        <path d="M6 8h12a4 4 0 013.8 5.3l-1.2 4a2 2 0 01-3.2 1l-3.1-2.5h-4.6l-3.1 2.5a2 2 0 01-3.2-1l-1.2-4A4 4 0 016 8z" />
        <path d="M7 11v4m-2-2h4m7-1h.01M18 14h.01" />
      </>
    ),
  };

  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
}

function ServiceIcon({ type }) {
  const paths = {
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
  };

  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  );
}

function MusicArtwork() {
  return (
    <div className="relative flex h-48 items-center justify-center sm:h-full">
      <div className="absolute h-48 w-48 rounded-full bg-[#00FF66]/10 blur-2xl" />
      <svg
        viewBox="0 0 260 220"
        className="relative h-full max-h-[220px] w-full max-w-[260px]"
        role="img"
        aria-label="Illustration of a portable speaker"
      >
        <defs>
          <linearGradient id="speaker-shell" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#383838" />
            <stop offset="1" stopColor="#090909" />
          </linearGradient>
        </defs>
        <path
          d="M39 62c0-15 12-27 27-27h128c15 0 27 12 27 27v96c0 15-12 27-27 27H66c-15 0-27-12-27-27z"
          fill="url(#speaker-shell)"
          stroke="#666"
          strokeWidth="3"
        />
        <circle cx="111" cy="110" r="42" fill="#121212" stroke="#606060" strokeWidth="5" />
        <circle cx="111" cy="110" r="27" fill="#242424" stroke="#393939" strokeWidth="4" />
        <circle cx="174" cy="110" r="26" fill="#111" stroke="#555" strokeWidth="4" />
        <circle cx="174" cy="110" r="13" fill="#252525" />
        <path d="M72 160h116" stroke="#00FF66" strokeWidth="3" strokeLinecap="round" />
        <circle cx="81" cy="160" r="3" fill="#00FF66" />
      </svg>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-[1170px] px-4 pb-8 pt-6 md:pb-12">
        <ApiCategoryNavigation mobile />

        <div className="grid min-w-0 gap-6 md:grid-cols-[250px_minmax(0,1fr)]">
          <ApiCategoryNavigation />

          <div className="relative flex min-h-[300px] items-center overflow-hidden rounded bg-black px-7 py-9 text-white sm:min-h-[360px] sm:px-12">
            <div className="relative z-10 max-w-[330px]">
              <p className="mb-4 flex items-center gap-3 text-sm text-white/80">
                <span className="text-2xl" aria-hidden="true">
                  
                </span>
                iPhone 14 Series
              </p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Up to 10%
                <br />
                off Voucher
              </h1>
              <Link
                href="/product"
                className="mt-6 inline-flex items-center gap-2 border-b border-white/80 pb-1 text-sm hover:border-white"
              >
                Shop Now <span aria-hidden="true">→</span>
              </Link>
            </div>

            <ApiHeroVisual />

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              {[0, 1, 2, 3, 4].map((dot) => (
                <span
                  key={dot}
                  className={`h-2 w-2 rounded-full ${
                    dot === 2 ? "bg-[#DB4444] ring-2 ring-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1170px] border-b border-black/10 px-4 pb-14 pt-8 md:pb-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading label="Today's" title="Flash Sales" />
          <div className="flex items-center justify-between gap-5">
            <FlashCountdown />
            <CarouselControls targetId="flash-sales-products" />
          </div>
        </div>
        <div className="mt-8">
          <ApiProductGrid
            id="flash-sales-products"
            limit={8}
            carousel
          />
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/product"
            className="inline-flex h-12 items-center rounded bg-[#DB4444] px-8 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a]"
          >
            View All Products
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1170px] border-b border-black/10 px-4 py-14 md:py-16">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading label="Categories" title="Browse By Category" />
          <CarouselControls targetId="browse-categories" />
        </div>
        <div
          id="browse-categories"
          className="mt-8 grid auto-cols-[160px] grid-flow-col gap-3 overflow-x-auto pb-2 md:gap-4"
        >
          {browseCategories.map((category) => (
            <Link
              key={category.name}
              href="/product"
              className={`flex min-h-[120px] flex-col items-center justify-center gap-3 border transition-colors hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-white ${
                category.active
                  ? "border-[#DB4444] bg-[#DB4444] text-white"
                  : "border-black/20"
              }`}
            >
              <CategoryIcon type={category.icon} />
              <span className="text-xs">{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <BestSellingProducts />

      <section className="mx-auto max-w-[1170px] px-4 py-4">
        <div className="grid items-center gap-6 overflow-hidden rounded bg-[#090909] px-7 py-8 text-white sm:grid-cols-2 sm:px-12 sm:py-10">
          <div className="relative z-10">
            <p className="text-sm font-semibold text-[#00FF66]">Categories</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              Enhance Your
              <br />
              Music Experience
            </h2>
            <div className="mt-5 flex gap-3">
              {["24", "7", "30"].map((item, index) => (
                <span
                  key={item}
                  className="flex h-12 w-12 flex-col items-center justify-center rounded-full bg-white text-black"
                >
                  <strong className="text-sm leading-4">{item}</strong>
                  <span className="text-[8px]">
                    {["HRS", "DAYS", "DAYS"][index]}
                  </span>
                </span>
              ))}
            </div>
            <Link
              href="/product"
              className="mt-6 inline-flex h-11 items-center rounded bg-[#00FF66] px-7 text-sm font-medium text-black hover:bg-[#00e65c]"
            >
              Buy Now
            </Link>
          </div>
          <MusicArtwork />
        </div>
      </section>

      <section className="mx-auto max-w-[1170px] px-4 py-14 md:py-16">
        <SectionHeading
          label="Our Products"
          title="Explore Our Products"
        />
        <div className="mt-8">
          <ApiProductGrid limit={8} pages />
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/product"
            className="inline-flex h-12 items-center rounded bg-[#DB4444] px-8 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a]"
          >
            View All Products
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1170px] px-4 pb-14 md:pb-16">
        <SectionHeading label="Featured" title="New Arrivals" />
        <ApiFeaturedTiles />
      </section>

      <section
        aria-label="Our customer promises"
        className="mx-auto grid max-w-[980px] gap-12 px-4 py-12 sm:grid-cols-3 sm:gap-6"
      >
        {services.map((service) => (
          <article
            key={service.title}
            className="flex flex-col items-center text-center"
          >
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-black/10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                <ServiceIcon type={service.icon} />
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
