import SignUpFormCard from "../../components/anon/SignUpFormCard";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="hidden md:flex flex-1 max-w-[60%] overflow-hidden">
        <img
          src="/landing-background 1.png"
          alt="Students studying"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 flex items-center justify-center p-10">
        <SignUpFormCard />
      </div>
    </div>
  );
}