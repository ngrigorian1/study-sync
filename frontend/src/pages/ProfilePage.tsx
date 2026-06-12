import { useParams } from "react-router-dom";
import ProfileBanner from "../components/profile/ProfileBanner";
import ReviewsSection from "../components/profile/ReviewsSection";
import AboutSection from "../components/profile/AboutSection";

export default function ProfilePage() {
  const { userId } = useParams();
  const id = Number(userId);

  return (
    <main className="bg-white">
      <ProfileBanner />
      {!Number.isNaN(id) && (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-8">
          <AboutSection userId={id} />
          <ReviewsSection userId={id} />
        </div>
      )}
    </main>
  );
}
