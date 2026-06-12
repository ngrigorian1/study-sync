export type UserProfile = {
    user_id: number;
    first_name: string;
    last_name: string;
    school: string | null;
    major: string | null;
    class_of: number | null;
    bio: string | null;
    availability: string | null;
    date_joined: string;
    avg_rating: number | null;
    sessions_attended: number;
    sessions_hosted: number;
    upcoming_sessions_count: number;
    review_count: number;
    enrolled_courses: {
      course_code: string;
      course_name: string;
      subject: string;
    }[];
};

export function isProfileComplete(profile: UserProfile): boolean {
return Boolean(
    profile.bio?.trim() &&
    profile.school?.trim() &&
    profile.major?.trim() &&
    profile.class_of &&
    profile.date_joined,
);
}

export async function fetchUserProfile(userId: number): Promise<UserProfile> {
    const base = import.meta.env.VITE_API_URL;
    const res = await fetch(`${base}/api/users/${userId}/profile/`);
    if (!res.ok) throw new Error("Failed to fetch profile");
    return res.json();
}