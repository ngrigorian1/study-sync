import SignUpFormCard from "../../components/anon/SignUpFormCard";

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-72px)] bg-gray-50 pt-8">
      {/* Left Image */}
      <div className="hidden flex-[1.6] items-center justify-start overflow-hidden lg:flex">
        <img
          src="/landing-background1.png"
          alt="Students studying"
          className="-translate-x-95 scale-100 max-w-none object-contain"
        />
      </div>

      {/* Right Form */}
      <div className="flex flex-1 items-center justify-center px-8 py-8">
        <SignUpFormCard />
      </div>
    </div>
  );
}