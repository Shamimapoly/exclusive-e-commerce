import Image from "next/image";
import SignUpForm from "@/components/SignUpForm";

export const metadata = { title: "Create an account | Exclusive" };

export default function SignUpPage() {
  return (
    <section className="mb-20 mt-10 grid w-full lg:mb-[160px] lg:grid-cols-[805fr_635fr] lg:mt-[60px]">
      {/* Side image: hidden on mobile/tablet, shown on desktop */}
      <div className="relative hidden min-h-[781px] lg:block">
        <Image
        
          src="/images/signUp.jpg"
          alt="Shopping cart with a smartphone and pink shopping bags"
          fill
          priority
          sizes="(min-width: 1024px) 56vw, 0px"
          className="rounded-sm object-cover"
        />
      </div>

      <div className="flex items-center justify-center px-4 py-12 lg:py-16">
        <SignUpForm />
      </div>
    </section>
  );
}