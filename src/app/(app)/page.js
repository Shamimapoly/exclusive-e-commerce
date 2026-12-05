import Link from "next/link";
import Image from "next/image";
import DirectionalArrow from "@/components/DirectionalArrow";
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
    <>
      <div className="relative mt-8 h-[250px] w-full sm:h-[320px] lg:hidden">
        <Image
          src="/images/music-speaker-hero.png"
          alt="JBL portable speaker"
          fill
          sizes="100vw"
          className="object-contain object-right"
        />
      </div>
      <div
        className="absolute inset-y-0 right-[-6px] hidden w-[63%] lg:block"
        style={{
          clipPath:
            "polygon(15.8% 49%, 16.2% 45%, 17.3% 41%, 19.5% 36.5%, 22.2% 32%, 25.3% 28%, 28.9% 24.5%, 32.9% 21.5%, 37.3% 19.2%, 41.8% 17.8%, 46.6% 17%, 52.1% 17.5%, 57.5% 18.8%, 62.9% 21%, 67.7% 24%, 72.3% 28.5%, 76.4% 33%, 79.9% 38%, 83.3% 43.5%, 86.7% 48%, 89.6% 52.5%, 91.8% 57%, 92.5% 61%, 91.8% 66%, 90% 70.5%, 87.4% 75%, 84% 78%, 79.9% 80.2%, 75.3% 81.4%, 70.5% 80.8%, 65.9% 79.4%, 61.2% 77.6%, 56.6% 75.8%, 52.1% 74.4%, 47.7% 73%, 43.6% 71.2%, 39.6% 69.4%, 35.8% 67.2%, 32.1% 64.8%, 28.8% 61.8%, 25.8% 58.6%, 23% 55.6%, 20.5% 52.6%, 18.6% 50.4%, 16.8% 49%)",
        }}
      >
        <Image
          src="/images/music-speaker-hero.png"
          alt="JBL portable speaker"
          fill
          sizes="63vw"
          className="object-contain object-right"
        />
      </div>
    </>
  );
}

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-[1170px] px-4 pb-8 pt-6 md:pb-12">
        <ApiCategoryNavigation mobile />

        <div className="grid min-w-0 gap-6 md:grid-cols-[250px_minmax(0,1fr)]">
          <ApiCategoryNavigation />

          <div className="relative flex min-h-[280px] items-center overflow-hidden rounded bg-black px-7 py-8 text-white sm:px-12 sm:py-5 lg:min-h-[344px] lg:pl-[53px]">
            <div className="relative z-10 max-w-[330px] lg:translate-y-2">
              <p className="mb-8 flex items-center gap-5 text-base text-white">
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16.4 8.3c-1.7 0-3.4-1.3-5.5-1.3-4 0-7.3 3.7-7.3 8.9 0 3.4 1.3 7 3 9.5 1.1 1.7 2.5 3.4 4.2 3.4 1.4 0 2.3-.9 4.7-.9 2.5 0 3.2.9 4.7.9 1.8 0 3.1-1.6 4.3-3.4 1-1.5 1.6-2.9 2.3-4.6-5.8-2.2-5.8-9.5.6-11.9-1.4-2.3-3.4-3.5-5.7-3.5-2.1 0-3.5 1.2-5.3 1.2Z" />
                  <path d="M20.2 5.2c1.2-1.5 1.8-3.1 1.7-4.7-1.8.1-3.8 1.3-5 2.8-1 1.2-1.8 2.9-1.6 4.5 1.8.1 3.7-.9 4.9-2.6Z" />
                </svg>
                iPhone 14 Series
              </p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Up to 10%
                <br />
                off Voucher
              </h1>
              <Link
                href="/product"
                className="mt-5 inline-flex items-center gap-3 text-base"
              >
                <span className="border-b border-white/80 pb-1 transition-colors hover:border-white">
                  Shop Now
                </span>
                <DirectionalArrow direction="right" />
              </Link>
            </div>

            <ApiHeroVisual />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1170px] border-b border-black/10 px-4 pb-14 pt-0 md:pb-16 lg:px-0">
        <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-[minmax(0,1fr)_auto_auto] lg:grid-cols-[276px_auto_1fr]">
          <SectionHeading label="Today's" title="Flash Sales" />
          <FlashCountdown />
          <div className="justify-self-start sm:justify-self-end">
            <CarouselControls targetId="flash-sales-products" arrowVariant="line" />
          </div>
        </div>
        <div className="mt-11">
          <ApiProductGrid id="flash-sales-products" limit={8} carousel />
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
          <CarouselControls targetId="browse-categories" arrowVariant="line" />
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
        <div className="relative mx-[-16px] flex min-h-[560px] flex-col justify-center overflow-hidden bg-black bg-[radial-gradient(ellipse_400px_420px_at_70%_56%,#3a3a3a_0%,#202020_50%,#141414_75%,#000_100%)] px-7 py-12 text-white sm:px-10 lg:h-[500px] lg:min-h-[500px] lg:px-14 lg:py-0">
          <div className="relative z-10 w-full max-w-[470px]">
            <p className="text-base font-semibold leading-6 text-[#00FF66]">
              Categories
            </p>
            <h2 className="mt-8 text-[30px] font-semibold leading-[1.25] sm:text-4xl lg:text-[55px] lg:leading-[1.09]">
              Enhance Your
              <br />
              Music Experience
            </h2>
            <div className="mt-8 flex flex-wrap gap-3 sm:gap-5">
              {[
                { value: "23", label: "Hours" },
                { value: "05", label: "Days" },
                { value: "59", label: "Minutes" },
                { value: "35", label: "Seconds" },
              ].map(({ value, label }) => (
                <span
                  key={label}
                  className="flex h-14 w-14 flex-col items-center justify-center rounded-full bg-white text-black sm:h-16 sm:w-16"
                >
                  <strong className="text-base leading-5">{value}</strong>
                  <span className="text-[10px] leading-3">{label}</span>
                </span>
              ))}
            </div>
            <Link
              href="/product"
              className="mt-9 inline-flex h-14 w-[171px] items-center justify-center rounded bg-[#00FF66] text-base font-medium text-white transition-colors hover:bg-[#00e65c]"
            >
              Buy Now!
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
          <ApiProductGrid limit={8} pages arrowVariant="line" />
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
