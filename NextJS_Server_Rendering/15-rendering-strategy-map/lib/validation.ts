export interface Course {
  id: string;
  title: string;
  category: 'frontend' | 'fullstack' | 'quality';
  seats: number;
  version: number;
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseCourse(value: unknown, at = 'course'): Course {
  if (!record(value)) throw new Error(`${at}: expected an object`);
  const { id, title, category, seats, version } = value;
  if (typeof id !== 'string' || !id.trim()) throw new Error(`${at}.id: expected a nonempty string`);
  if (typeof title !== 'string' || !title.trim()) throw new Error(`${at}.title: expected a nonempty string`);
  if (category !== 'frontend' && category !== 'fullstack' && category !== 'quality') throw new Error(`${at}.category: unknown category`);
  if (typeof seats !== 'number' || !Number.isInteger(seats) || seats < 0) throw new Error(`${at}.seats: expected an integer >= 0`);
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) throw new Error(`${at}.version: expected an integer >= 1`);
  return { id, title, category, seats, version };
}

export function parseCourses(value: unknown): Course[] {
  if (!Array.isArray(value)) throw new Error('courses: expected an array');
  const rows: unknown[] = value;
  return rows.map((row, index) => parseCourse(row, `courses[${index}]`));
}
