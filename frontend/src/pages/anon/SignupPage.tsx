import SignUpFormCard from "../../components/anon/SignUpFormCard";

export default function SignupPage() {
  return (
    <div className="min-h-[calc(100vh-130px)] bg-gray-50">
      {/* Desktop layout */}
      <div className="hidden lg:flex min-h-[calc(100vh-130px)]">
        <div className="flex-[1.25] overflow-hidden">
          <img
            src="/landing-background1.png"
            alt="Students studying"
            className="-translate-x-95 scale-100 max-w-none object-contain"
          />
        </div>

        <div className="flex items-center justify-center py-10 px-10">
          <SignUpFormCard />
        </div>
      </div>

      {/* Mobile layout */}
      <div className="flex flex-col lg:hidden">
        <div className="flex justify-center px-4 py-6">
          <SignUpFormCard />
        </div>

        {/* Mobile image below form */}
        <div className="block overflow-hidden lg:hidden">
          <img
            src="/landing-background1.png"
            alt="Students studying"
            className="-translate-x-20 scale-135 w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
