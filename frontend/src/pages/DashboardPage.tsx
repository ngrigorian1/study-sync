import ProfileSummary from "../components/dashboard/ProfileSummary";
import UpNextCard from "../components/dashboard/UpNextCard";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <ProfileSummary />
        <UpNextCard />
      </div>
    </main>
  );
}