import SignUpFormCard from "../components/anon/SignUpFormCard";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="signup-image-panel">
        <img
          src="/landing-background1.png"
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