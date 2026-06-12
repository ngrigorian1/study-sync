import { useParams } from "react-router-dom";
import ProfileBanner from "../components/profile/ProfileBanner";
import ReviewsSection from "../components/profile/ReviewsSection";
import AboutSection from "../components/profile/AboutSection";
import PublicProfileCard from "../components/auth/PublicProfileCard";

export default function ProfilePage() {
  const { userId } = useParams();
  const id = Number(userId);

  return (
    <main className="bg-white">
      <ProfileBanner />
      {!Number.isNaN(id) && (
        <div className="mx-auto max-w-4xl px-4 py-8 flex flex-col gap-6">
          <PublicProfileCard userId={id} />
          <AboutSection userId={id} />
          <ReviewsSection userId={id} />
        </div>
      )}
    </main>
  );
}
