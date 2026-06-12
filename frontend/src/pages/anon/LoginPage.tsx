import LoginFormCard from "../../components/anon/LoginFormCard";

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-72px)] flex-col bg-white pt-8 lg:flex-row">
      {/* Desktop image */}
      <div className="hidden flex-[1.6] items-center justify-start overflow-hidden lg:flex">
        <img
          src="/landing-background1.png"
          alt="Students studying together"
          className="-translate-x-95 scale-100 max-w-none object-contain"
        />
      </div>

      {/* Form */}
      <div className="flex flex-1 items-center justify-center px-8 py-8">
        <LoginFormCard />
      </div>

      {/* Mobile image below form */}
      <div className="block overflow-hidden lg:hidden">
        <img
          src="/landing-background1.png"
          alt="Students studying together"
          className="-translate-x-20 scale-135 w-full object-contain"
        />
      </div>
    </div>
  );
}
