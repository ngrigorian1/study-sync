import PublicProfileCard from "../../components/auth/PublicProfileCard";
import { useParams } from "react-router-dom";

export default function ProfilePage() {
  const { id } = useParams();

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-130px)] px-8 py-12">
      <PublicProfileCard userId={Number(id)} />
    </div>
  );
}