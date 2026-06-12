import UpNextCard from "../components/dashboard/UpNextCard";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <UpNextCard />
      </div>
    </main>
  );
}