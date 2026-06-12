export type StoredUser = {
  id: number;
  firstName: string;
  lastName?: string;
  email?: string;
};

const TOKEN_KEY = "studysync_token";
const USER_KEY = "studysync_user";

export function saveToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function saveUser(
  id: number,
  firstName: string,
  lastName?: string,
  email?: string,
) {
  localStorage.setItem(
    USER_KEY,
    JSON.stringify({
      id,
      firstName,
      lastName,
      email,
    }),
  );
}

export function getUser(): StoredUser | null {
  const user = localStorage.getItem(USER_KEY);

  if (!user) {
    return null;
  }

  return JSON.parse(user);
}

export function clearUser() {
  localStorage.removeItem(USER_KEY);
}