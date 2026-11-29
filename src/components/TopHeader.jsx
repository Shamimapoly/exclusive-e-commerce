export default function TopHeader() {
  return (
    <div className="bg-black text-white">
      <div className="mx-auto flex max-w-[1170px] items-center justify-center gap-4 px-4 py-3 text-xs sm:text-sm md:justify-between">
        {/* spacer keeps the message centered on desktop */}
        <span className="hidden w-24 md:block" aria-hidden="true" />

        <p className="text-center leading-5">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
          <a href="/shop" className="ml-1 font-semibold underline underline-offset-2">
            ShopNow
          </a>
        </p>

        <label className="hidden w-24 items-center justify-end gap-2 md:flex">
          <span className="sr-only">Language</span>
          <select
            defaultValue="en"
            className="cursor-pointer appearance-none bg-transparent pr-1 text-sm outline-none"
          >
            <option className="text-black" value="en">English</option>
            <option className="text-black" value="bn">বাংলা</option>
          </select>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </label>
      </div>
    </div>
  );
}
