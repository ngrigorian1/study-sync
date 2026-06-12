import { getToken } from "../auth/storage";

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

export type CreateSessionPayload = {
  title: string;
  course: string;
  description?: string;
  date: string;
  start_time: string;
  end_time: string;
  location_type: "in_person" | "virtual";
  location?: string | null;
  virtual_link?: string | null;
  max_members: number;
  subject?: string;
  course_name?: string;
};

export type SessionApiError = Error & {
  fieldErrors: Record<string, string>;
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
  const token = getToken();

  const res = await fetch(`${base}/api/sessions/?${params}`, {
    headers: token ? { Authorization: `Token ${token}` } : {},
  });
  if (!res.ok) throw new Error("Failed to fetch sessions");
  const data = await res.json();
  return data.sessions;
}

function parseApiError(data: unknown, fallback: string): string {
  if (typeof data === "object" && data !== null) {
    const obj = data as Record<string, unknown>;

    if (typeof obj.error === "string") {
      return obj.error;
    }

    for (const value of Object.values(obj)) {
      if (Array.isArray(value) && typeof value[0] === "string") {
        return value[0];
      }
    }
  }

  return fallback;
}

function parseFieldErrors(data: unknown): Record<string, string> {
  const errors: Record<string, string> = {};

  if (typeof data === "object" && data !== null) {
    for (const [key, value] of Object.entries(
      data as Record<string, unknown>,
    )) {
      if (Array.isArray(value) && typeof value[0] === "string") {
        errors[key] = value[0];
      }
    }
  }

  return errors;
}

function throwSessionError(data: unknown, fallback: string): never {
  const fieldErrors = parseFieldErrors(data);
  const err = new Error(parseApiError(data, fallback)) as SessionApiError;
  err.fieldErrors = fieldErrors;
  throw err;
}

export async function createSession(
  token: string,
  payload: CreateSessionPayload,
): Promise<Session> {
  const base = import.meta.env.VITE_API_URL;
  const res = await fetch(`${base}/api/sessions/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throwSessionError(data, "Failed to create session.");
  }

  return data;
}

export async function joinSession(
  token: string,
  sessionId: number,
): Promise<Session> {
  const base = import.meta.env.VITE_API_URL;
  const res = await fetch(`${base}/api/sessions/${sessionId}/join/`, {
    method: "POST",
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throwSessionError(data, "Failed to join session.");
  }

  return data.session;
}

export type SessionMember = {
  user_id: number;
  name: string;
};

export async function fetchSessionMembers(
  sessionId: number,
): Promise<SessionMember[]> {
  const base = import.meta.env.VITE_API_URL;

  const res = await fetch(`${base}/api/sessions/${sessionId}/members/`);

  if (!res.ok) {
    throw new Error("Failed to fetch session members");
  }

  const data = await res.json();
  return data.members;
}