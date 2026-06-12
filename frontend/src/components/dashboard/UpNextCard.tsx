import { useEffect, useState } from "react";
import type { Session } from "../../api/sessions";
import { getToken } from "../../auth/storage";
import SessionCard from "../sessions/SessionCard";

export default function UpNextCard() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUpNext() {
      try {
        const base = import.meta.env.VITE_API_URL;
        const token = getToken();

        const res = await fetch(`${base}/api/sessions/`, {
          headers: token
            ? {
                Authorization: `Token ${token}`,
              }
            : {},
        });

        if (!res.ok) {
          setSession(null);
          return;
        }

        const data = await res.json();
        const sessions: Session[] = data.sessions || [];

        const joinedSessions = sessions
          .filter((s) => s.user_has_joined)
          .sort((a, b) => {
            const dateA = new Date(`${a.date}T${a.start_time}`);
            const dateB = new Date(`${b.date}T${b.start_time}`);
            return dateA.getTime() - dateB.getTime();
          });

        setSession(joinedSessions[0] || null);
      } catch {
        setSession(null);
      } finally {
        setLoading(false);
      }
    }

    loadUpNext();
  }, []);

  return (
    <section className="w-full max-w-md rounded-md border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-black">Up Next:</h2>

      {loading && <p className="text-sm text-gray-500">Loading...</p>}

      {!loading && !session && (
        <p className="text-sm text-gray-500">No upcoming sessions</p>
      )}

      {!loading && session && <SessionCard session={session} />}
    </section>
  );
}