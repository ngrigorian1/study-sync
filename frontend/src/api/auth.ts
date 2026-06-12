import { getToken } from "../auth/storage";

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

type ApiErrorResponse = {
  error?: string;
  email?: string[];
  password?: string[];
  first_name?: string[];
  last_name?: string[];
  non_field_errors?: string[];
  detail?: string;
};

function getApiBase() {
  return import.meta.env.VITE_API_URL;
}

function getErrorMessage(data: ApiErrorResponse) {
  if (data.error) return data.error;
  if (data.detail) return data.detail;
  if (data.email?.length) return data.email[0];
  if (data.password?.length) return data.password[0];
  if (data.first_name?.length) return data.first_name[0];
  if (data.last_name?.length) return data.last_name[0];
  if (data.non_field_errors?.length) return data.non_field_errors[0];

  return "Something went wrong. Please try again.";
}

async function parseResponse<T>(res: Response): Promise<T> {
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};

  if (!res.ok) {
    throw new Error(getErrorMessage(data));
  }

  return data as T;
}

export async function register(
  firstName: string,
  lastName: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  const base = getApiBase();

  const res = await fetch(`${base}/api/auth/register/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      first_name: firstName,
      last_name: lastName,
      email,
      password,
    }),
  });

  return parseResponse<AuthResponse>(res);
}

export async function login(
  email: string,
  password: string,
): Promise<AuthResponse> {
  const base = getApiBase();

  const res = await fetch(`${base}/api/auth/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  return parseResponse<AuthResponse>(res);
}

export async function logout() {
  const base = getApiBase();
  const token = getToken();

  const res = await fetch(`${base}/api/auth/logout/`, {
    method: "POST",
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  return parseResponse<{ message: string }>(res);
}

export async function getMe(): Promise<AuthUser> {
  const base = getApiBase();
  const token = getToken();

  const res = await fetch(`${base}/api/auth/me/`, {
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  return parseResponse<AuthUser>(res);
}