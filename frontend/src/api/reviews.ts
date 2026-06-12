export type Review = {
  id: number;
  reviewer_name: string;
  reviewer_id: number;
  rating: number;
  comment: string;
  created_at: string;
};

export type CreateReviewPayload = {
  rating: number;
  comment: string;
};

export type ReviewApiError = Error & {
  fieldErrors: Record<string, string>;
};

// make this into a shared function??
function parseApiError(data: unknown, fallback: string): string {
  if (typeof data === "object" && data !== null) {
    const obj = data as Record<string, unknown>;

    if (typeof obj.error === "string") {
      return obj.error;
    }

    if (
      Array.isArray(obj.non_field_errors) &&
      typeof obj.non_field_errors[0] === "string"
    ) {
      return obj.non_field_errors[0];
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

function throwReviewError(data: unknown, fallback: string): never {
  const fieldErrors = parseFieldErrors(data);
  const err = new Error(parseApiError(data, fallback)) as ReviewApiError;
  err.fieldErrors = fieldErrors;
  throw err;
}

export async function fetchUserReviews(userId: number): Promise<Review[]> {
  const base = import.meta.env.VITE_API_URL;
  const res = await fetch(`${base}/api/users/${userId}/reviews/`);

  if (!res.ok) {
    throw new Error("Failed to fetch reviews");
  }

  const data = await res.json();
  return data.reviews;
}

export async function createReview(
  token: string,
  userId: number,
  payload: CreateReviewPayload,
): Promise<Review> {
  const base = import.meta.env.VITE_API_URL;
  const res = await fetch(`${base}/api/users/${userId}/reviews/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throwReviewError(data, "Failed to submit review.");
  }

  return data;
}
