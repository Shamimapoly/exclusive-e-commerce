import Image from "next/image";

export default function ApiHeroVisual() {
  return (
    <div
      className="absolute inset-y-0 right-0 hidden w-[55%] items-center justify-center lg:flex"
      aria-hidden="true"
    >
      <Image
        src="/images/iphone14-hero.png"
        alt=""
        width={470}
        height={344}
        sizes="(max-width: 1168px) 55vw, 470px"
        className="absolute right-[-6.5%] top-1/2 h-auto w-full max-w-[470px] -translate-y-1/2"
      />
    </div>
  );
}
