import 'server-only';
import { parseCourses } from './validation';

export async function getCourses(options: RequestInit, query = '') {
  const base = process.env.COURSE_API_URL;
  if (!base) throw new Error('Set COURSE_API_URL on the server');
  const response = await fetch(new URL(`/courses${query}`, base), {
    ...options,
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error(`Course service HTTP ${response.status}`);
  const data: unknown = await response.json();
  return parseCourses(data);
}
