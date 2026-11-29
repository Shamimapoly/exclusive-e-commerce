import Image from "next/image";
import LoginForm from "@/components/LoginForm";

export const metadata = { title: "Log in | Exclusive" };

export default function LoginPage() {
  return (
    <main className="mx-auto my-6 grid w-full max-w-[1300px] overflow-hidden sm:my-10 lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-[130px]">
      <div className="relative min-h-[220px] sm:min-h-[420px] lg:min-h-[650px]">
        <Image
          src="/images/signUp.jpg"
          alt="A shopping cart, smartphone, and shopping bags"
          fill
          priority
          sizes="(min-width: 1024px) 61vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex min-h-[440px] items-center justify-center px-4 py-12 text-black sm:min-h-[500px] sm:px-12 lg:px-10">
        <LoginForm />
      </div>
    </main>
  );
}
