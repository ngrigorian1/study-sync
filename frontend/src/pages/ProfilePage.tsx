import { useParams } from "react-router-dom";
import ProfileBanner from "../components/profile/ProfileBanner";
import ReviewsSection from "../components/profile/ReviewsSection";

export default function ProfilePage() {
  const { userId } = useParams();
  const id = Number(userId);

  return (
    <main className="bg-white">
      <ProfileBanner />
      {!Number.isNaN(id) && (
        <div className="mx-auto max-w-4xl px-4 py-8">
          <ReviewsSection userId={id} />
        </div>
      )}
    </main>
  );
}
