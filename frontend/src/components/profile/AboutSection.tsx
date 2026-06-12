import { useEffect, useState } from "react";
import {
  fetchUserProfile,
  isProfileComplete,
  type UserProfile,
} from "../../api/profile";

type Props = {
  userId: number;
};

function formatJoinedDate(iso: string): string {
  const date = new Date(iso);
  const formatted = date.toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });
  return `Joined ${formatted}`;
}

function DetailRow({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <img src={icon} alt="" className="h-5 w-5 shrink-0" />
      <span className="text-gray-800">{text}</span>
    </div>
  );
}

export default function AboutSection({ userId }: Props) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadedUserId, setLoadedUserId] = useState<number | null>(null);

  const loading = loadedUserId !== userId;

  useEffect(() => {
    let cancelled = false;

    fetchUserProfile(userId)
      .then((data) => {
        if (!cancelled) {
          setProfile(data);
          setError(null);
          setLoadedUserId(userId);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Failed to load profile.");
          setLoadedUserId(userId);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      {loading && <p className="text-sm text-gray-500">Loading...</p>}
      {error && !loading && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && profile && (
        <>
          <div className="mb-4 flex items-center gap-2">
            <img src="/purple-user.svg" alt="" className="h-5 w-5" />
            <h2 className="text-lg font-semibold text-gray-900">
              About {profile.first_name}
            </h2>
          </div>

          {!isProfileComplete(profile) ? (
            <p className="text-sm text-gray-500">Profile is not complete.</p>
          ) : (
            <>
              <p className="text-gray-800">{profile.bio}</p>
              <hr className="my-4 border-gray-200" />
              <DetailRow icon="/diploma.svg" text={profile.school!} />
              <DetailRow icon="/graduation-hat.svg" text={profile.major!} />
              <DetailRow
                icon="/hourglass.svg"
                text={`Class of ${profile.class_of}`}
              />
              <DetailRow
                icon="/purple-calendar.svg"
                text={formatJoinedDate(profile.date_joined)}
              />
            </>
          )}
        </>
      )}
    </section>
  );
}
