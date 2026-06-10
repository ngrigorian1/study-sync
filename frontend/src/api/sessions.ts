export type Session = {
  id: number;
  title: string;
  course: string;
  subject: string;
  host_name: string;
  date: string;
  start_time: string;
  end_time: string;
  location_type: "in_person" | "virtual";
  max_members: number;
  current_members: number;
  is_full: boolean;
  avg_member_rating: number | null;
  user_has_joined: boolean;
};

export type SessionFilters = {
  view?: "all" | "popular" | "recommended";
  subject?: string;
  search?: string;
  date?: string;
  start_time?: string;
  location_type?: "in_person" | "virtual" | "";
};

export async function fetchSessions(
  filters: SessionFilters,
): Promise<Session[]> {
  const params = new URLSearchParams();
  if (filters.view && filters.view !== "all") params.set("view", filters.view);
  if (filters.subject) params.set("subject", filters.subject);
  if (filters.search) params.set("search", filters.search);
  if (filters.date) params.set("date", filters.date);
  if (filters.start_time) params.set("start_time", filters.start_time);
  if (filters.location_type) params.set("location_type", filters.location_type);

  const base = import.meta.env.VITE_API_URL;
  const res = await fetch(`${base}/api/sessions/?${params}`);
  if (!res.ok) throw new Error("Failed to fetch sessions");
  const data = await res.json();
  return data.sessions;
}
