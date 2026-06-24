import { Course, CourseResponse } from "@/types/course";

const API_BASE = 'https://api.codingthailand.com/api';

export async function getCourses(): Promise<Course[]> {
  const res = await fetch(`${API_BASE}/course`);
  if (!res.ok) {
    throw new Error('Failed to fetch courses');
  }
  const json: CourseResponse = await res.json();
  return json.data;
}
