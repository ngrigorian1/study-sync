import { useState, useEffect } from "react";
import { fetchSessions, joinSession } from "../../api/sessions";
import type { Session } from "../../api/sessions";
import SessionCard from "../../components/sessions/SessionCard";
import FilterBar from "../../components/sessions/FilterBar";
import FiltersDropdown from "../../components/sessions/FiltersDropdown";
import SearchBar from "../../components/sessions/SearchBar";
import BrowseHero from "../../components/sessions/BrowseHero";
import { useNavigate } from "react-router-dom";
import { getToken } from "../../auth/storage";
import CreateSessionModal from "../../components/sessions/CreateSessionModal";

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

      <main className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-6">
        {/* Search bar and filters */}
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
            className="flex items-center gap-1.5 bg-ss-purple hover:bg-purple-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
          >
            <span className="text-base leading-none">+</span>
            Create Session
          </button>
        </div>

        {/* Filter chips */}
        <FilterBar
          view={view}
          locationFilter={locationFilter}
          onViewChange={setView}
          onLocationChange={setLocationFilter}
        />

        {/* Results */}
        {loading && (
          <p className="text-gray-500 text-sm">Loading sessions...</p>
        )}

        {error && <p className="text-red-500 text-sm">{error}</p>}

        {!loading && !error && sessions.length === 0 && (
          <p className="text-gray-500 text-sm">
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
    </>
  );
}
