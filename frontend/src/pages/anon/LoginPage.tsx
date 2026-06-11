import LoginFormCard from "../../components/anon/LoginFormCard";

export default function LoginPage() {
  return (
    <div className="flex flex-1 min-h-[calc(100vh-130px)]">
      <div className="flex-1 flex items-center justify-center">
        <img
          src="/landing-background1.png"
          alt="Students studying together"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex items-center justify-center px-12">
        <LoginFormCard />
      </div>
    </div>
  );
}