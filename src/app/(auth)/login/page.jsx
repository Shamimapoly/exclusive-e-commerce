import Image from "next/image";
import LoginForm from "@/components/LoginForm";

export const metadata = { title: "Log in | Exclusive" };

export default function LoginPage() {
  return (
    <main className="mb-20 mt-10 grid w-full lg:mb-[160px] lg:grid-cols-[805fr_635fr] lg:mt-[60px]">
      <div className="relative hidden min-h-[781px] lg:block">
        <Image
          src="/images/signUp.jpg"
          alt="Shopping cart with a smartphone and pink shopping bags"
          fill
          sizes="(min-width: 1024px) 56vw, 0px"
          className="object-cover"
        />
      </div>

      <div className="flex items-center justify-center px-4 py-12 text-black lg:py-16">
        <LoginForm />
      </div>
    </main>
  );
}
