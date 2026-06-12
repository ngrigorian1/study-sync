export type Course = {
  course_code: string;
};

export async function fetchCourses(): Promise<Course[]> {
  const base = import.meta.env.VITE_API_URL;
  const res = await fetch(`${base}/api/courses/`);

  if (!res.ok) {
    throw new Error("Failed to fetch courses");
  }

  const data = await res.json();
  return data.courses;
}
