export type AuthUser = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};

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

export async function register(
  firstName: string,
  lastName: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  const base = import.meta.env.VITE_API_URL;
  const res = await fetch(`${base}/api/auth/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      first_name: firstName,
      last_name: lastName,
      email,
      password,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      parseApiError(data, "Registration failed. Please try again."),
    );
  }

  return data;
}

export async function login(
  email: string,
  password: string,
): Promise<AuthResponse> {
  const base = import.meta.env.VITE_API_URL;
  const res = await fetch(`${base}/api/auth/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(parseApiError(data, "Login failed. Please try again."));
  }

  return data;
}

export async function getMe(token: string): Promise<AuthUser> {
  const base = import.meta.env.VITE_API_URL;
  const res = await fetch(`${base}/api/auth/me/`, {
    headers: { Authorization: `Token ${token}` },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(parseApiError(data, "Failed to fetch user."));
  }

  return data;
}

export async function logout(token: string): Promise<void> {
  const base = import.meta.env.VITE_API_URL;
  const res = await fetch(`${base}/api/auth/logout/`, {
    method: "POST",
    headers: { Authorization: `Token ${token}` },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(parseApiError(data, "Logout failed. Please try again."));
  }
}