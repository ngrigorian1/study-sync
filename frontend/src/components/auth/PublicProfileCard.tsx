import { useEffect, useState } from "react";
import { User, Star } from "lucide-react";

interface Profile {
  first_name: string;
  last_name: string;
  avg_rating: number | null;
  review_count: number;
  sessions_attended: number;
  sessions_hosted: number;
}

export default function PublicProfileCard({ userId }: { userId: number }) {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    fetch(`/api/users/${userId}/profile/`)
      .then((res) => res.json())
      .then((data) => setProfile(data));
  }, [userId]);

  if (!profile) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 w-full max-w-md">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center">
          <User className="text-purple-500 w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          {profile.first_name} {profile.last_name}
        </h2>
      </div>

      <hr className="border-gray-200 mb-4" />

      <div className="flex items-center justify-around text-center">
        <div>
          <div className="flex items-center justify-center gap-1 text-yellow-400 font-bold text-lg">
            <Star size={18} fill="currentColor" />
            {profile.avg_rating !== null ? profile.avg_rating.toFixed(1) : "—"}
          </div>
          <p className="text-gray-500 text-xs mt-0.5">{profile.review_count} Reviews</p>
        </div>

        <div className="border-l border-gray-200 h-10" />

        <div>
          <p className="font-bold text-lg text-gray-900">{profile.sessions_attended}</p>
          <p className="text-gray-500 text-xs mt-0.5">Sessions Attended</p>
        </div>

        <div className="border-l border-gray-200 h-10" />

        <div>
          <p className="font-bold text-lg text-gray-900">{profile.sessions_hosted}</p>
          <p className="text-gray-500 text-xs mt-0.5">Sessions Hosted</p>
        </div>
      </div>
    </div>
  );
}