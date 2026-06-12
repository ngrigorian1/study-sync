const TOKEN_KEY = "studysync_token";
const USER_KEY = "studysync_user";

export type StoredUser = {
  id: number;
  firstName: string;
};

export function saveToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function saveUser(id: number, firstName: string): void {
  localStorage.setItem(USER_KEY, JSON.stringify({ id, firstName }));
}

export function getUser(): StoredUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  return JSON.parse(raw) as StoredUser;
}

export function clearUser(): void {
  localStorage.removeItem(USER_KEY);
}

export function clearAuth(): void {
  clearToken();
  clearUser();
}
