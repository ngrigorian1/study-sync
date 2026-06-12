import { useEffect, useState } from "react";
import { getMe } from "../../api/auth";
import { getToken } from "../../auth/storage";
import type { Session } from "../../api/sessions";
import schoolIcon from "../../assets/school.png";
import majorIcon from "../../assets/major.png";

type ProfileData = {
  user_id: number;
  first_name: string;
  last_name: string;
  school: string;
  major: string;
  avg_rating: number | null;
  sessions_attended: number;
  sessions_hosted: number;
};

export default function ProfileSummary() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [upcomingCount, setUpcomingCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfileSummary() {
      try {
        const token = getToken();

        if (!token) {
          setProfile(null);
          return;
        }

        const user = await getMe(token);
        const base = import.meta.env.VITE_API_URL;

        const profileRes = await fetch(
          `${base}/api/users/${user.id}/profile/`,
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          },
        );

        if (!profileRes.ok) {
          setProfile(null);
          return;
        }

        const profileData = await profileRes.json();
        setProfile(profileData);

        const sessionsRes = await fetch(`${base}/api/sessions/`, {
          headers: {
            Authorization: `Token ${token}`,
          },
        });

        if (sessionsRes.ok) {
          const sessionsData = await sessionsRes.json();
          const sessions: Session[] = sessionsData.sessions || [];

          const count = sessions.filter((session) => {
            if (!session.user_has_joined) return false;

            const sessionDate = new Date(
              `${session.date}T${session.start_time}`,
            );

            return sessionDate >= new Date();
          }).length;

          setUpcomingCount(count);
        }
      } catch {
        setProfile(null);
      } finally {
        setLoading(false);
      }
    }

    loadProfileSummary();
  }, []);

  if (loading) {
    return (
      <section className="w-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-gray-500">Loading profile...</p>
      </section>
    );
  }

  if (!profile) {
    return (
      <section className="w-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-gray-500">Log in to view your dashboard.</p>
      </section>
    );
  }

  const fullName = `${profile.first_name} ${profile.last_name}`;
  const firstName = profile.first_name;
  const rating = profile.avg_rating ?? 0;

  return (
    <section className="w-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="josefin-heading mb-5 text-4xl font-semibold text-black">
        Welcome back, {firstName}.
      </h1>

      <div className="flex flex-col gap-4 rounded-lg border border-gray-200 p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-ss-purple text-ss-purple">
            <svg
              className="h-20 w-20"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="32"
                cy="22"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M14 56C17 43 26 38 32 38C38 38 47 43 50 56"
                fill="currentColor"
                opacity="0.8"
              />
            </svg>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-black">{fullName}</h2>

            <div className="mt-2 flex items-center gap-2 text-lg text-gray-800">
              <img
                src={schoolIcon}
                alt="School"
                className="h-7 w-7 object-contain"
              />
              <span>{profile.school}</span>
            </div>

            <div className="mt-1 flex items-center gap-2 text-lg text-gray-800">
              <img
                src={majorIcon}
                alt="Major"
                className="h-7 w-7 object-contain"
              />
              <span>{profile.major}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-16 gap-y-4 text-center">
          <div>
            <p className="text-lg text-black">Average Rating:</p>
            <p className="text-2xl font-bold text-yellow-500">
              ★{rating.toFixed(1)}
            </p>
          </div>

          <div>
            <p className="text-lg text-black">Sessions Attended:</p>
            <p className="text-2xl text-black">
              {profile.sessions_attended}
            </p>
          </div>

          <div>
            <p className="text-lg text-black">Upcoming Sessions:</p>
            <p className="text-2xl text-black">{upcomingCount}</p>
          </div>

          <div>
            <p className="text-lg text-black">Sessions Hosted:</p>
            <p className="text-2xl text-black">
              {profile.sessions_hosted}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}