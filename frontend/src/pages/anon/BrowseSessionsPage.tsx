import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchSessions, joinSession } from "../../api/sessions";
import type { Session } from "../../api/sessions";
import SessionCard from "../../components/sessions/SessionCard";
import FilterBar from "../../components/sessions/FilterBar";
import FiltersDropdown from "../../components/sessions/FiltersDropdown";
import SearchBar from "../../components/sessions/SearchBar";
import BrowseHero from "../../components/sessions/BrowseHero";
import CreateSessionModal from "../../components/sessions/CreateSessionModal";
import SessionMembersModal from "../../components/sessions/SessionMembersModal";
import { getToken } from "../../auth/storage";

type ViewMode = "all" | "popular" | "recommended";
type LocationFilter = "in_person" | "virtual" | "";

export default function BrowseSessionsPage() {
  const [view, setView] = useState<ViewMode>("all");
  const [locationFilter, setLocationFilter] = useState<LocationFilter>("");
  const [search, setSearch] = useState("");
  const [advancedFilters, setAdvancedFilters] = useState({
    subject: "",
    date: "",
    startTime: "",
  });

  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [modalOpen, setModalOpen] = useState(false);
  const [joiningId, setJoiningId] = useState<number | null>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<number | null>(
    null,
  );

  const navigate = useNavigate();

  function handleCreateClick() {
    if (!getToken()) {
      navigate("/signup");
      return;
    }

    setModalOpen(true);
  }

  function handleSessionCreated(session: Session) {
    setSessions((prev) => [session, ...prev]);
    setModalOpen(false);
  }

  async function handleJoin(sessionId: number) {
    const token = getToken();

    if (!token) {
      navigate("/signup");
      return;
    }

    setJoiningId(sessionId);

    try {
      const updated = await joinSession(token, sessionId);
      setSessions((prev) =>
        prev.map((s) => (s.id === sessionId ? updated : s)),
      );
    } catch {
      // join failed — card stays in current state
    } finally {
      setJoiningId(null);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let cancelled = false;

    fetchSessions({
      view,
      location_type: locationFilter || undefined,
      search: debouncedSearch || undefined,
      subject: advancedFilters.subject || undefined,
      date: advancedFilters.date || undefined,
      start_time: advancedFilters.startTime || undefined,
    })
      .then((data) => {
        if (!cancelled) {
          setSessions(data);
          setError(null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Something went wrong loading sessions. Please try again.");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [view, locationFilter, debouncedSearch, advancedFilters]);

  return (
    <>
      <BrowseHero />

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-full md:flex-1">
            <SearchBar value={search} onChange={setSearch} />
          </div>

          <FiltersDropdown
            filters={advancedFilters}
            onApply={setAdvancedFilters}
          />

          <button
            onClick={handleCreateClick}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-ss-purple px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-600"
          >
            <span className="text-base leading-none">+</span>
            Create Session
          </button>
        </div>

        <FilterBar
          view={view}
          locationFilter={locationFilter}
          onViewChange={setView}
          onLocationChange={setLocationFilter}
        />

        {loading && (
          <p className="text-sm text-gray-500">Loading sessions...</p>
        )}

        {error && <p className="text-sm text-red-500">{error}</p>}

        {!loading && !error && sessions.length === 0 && (
          <p className="text-sm text-gray-500">
            No sessions found. Try adjusting your filters.
          </p>
        )}

        {!loading && !error && sessions.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sessions.map((session) => (
              <SessionCard
                key={session.id}
                session={session}
                onJoin={handleJoin}
                joinLoading={joiningId === session.id}
                onViewMembers={setSelectedSessionId}
              />
            ))}
          </div>
        )}
      </main>

      <CreateSessionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={handleSessionCreated}
      />

      {selectedSessionId && (
        <SessionMembersModal
          sessionId={selectedSessionId}
          onClose={() => setSelectedSessionId(null)}
        />
      )}
    </>
  );
}