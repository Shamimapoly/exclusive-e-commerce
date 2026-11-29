import Image from "next/image";
import LoginForm from "@/components/LoginForm";

export const metadata = { title: "Log in | Exclusive" };

export default function LoginPage() {
  return (
    <main className="mx-auto my-10 grid w-full max-w-[1300px] overflow-hidden lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-[130px]">
      <div className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-[650px]">
        <Image
          src="/images/signUp.jpg"
          alt="A shopping cart, smartphone, and shopping bags"
          fill
          priority
          sizes="(min-width: 1024px) 61vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex min-h-[500px] items-center justify-center px-6 py-14 text-white sm:px-12 lg:px-10">
        <LoginForm />
      </div>
    </main>
  );
}
