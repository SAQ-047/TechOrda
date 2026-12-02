import { isCategory, type Course } from './model';
export type ValidationResult = { ok: true; data: Course[] } | { ok: false; error: { path: string; message: string } };
function fail(path: string, message: string): ValidationResult { return { ok: false, error: { path, message } }; }
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
export function parseCourses(input: unknown): ValidationResult {
  if (!Array.isArray(input)) return fail('$', 'Ожидается массив курсов.');
  const rows: readonly unknown[] = input;
  const data: Course[] = [];
  for (const [index, row] of rows.entries()) {
    const path = `[${index}]`;
    if (!isRecord(row)) return fail(path, 'Ожидается объект курса.');
    if (typeof row.id !== 'string' || row.id.trim() === '') return fail(`${path}.id`, 'Ожидается непустая строка.');
    if (typeof row.title !== 'string' || row.title.trim() === '') return fail(`${path}.title`, 'Ожидается непустая строка.');
    if (!isCategory(row.category)) return fail(`${path}.category`, 'Допустимы frontend, fullstack и quality.');
    if (typeof row.seats !== 'number' || !Number.isInteger(row.seats) || row.seats < 0) return fail(`${path}.seats`, 'Ожидается целое число от 0.');
    if (typeof row.version !== 'number' || !Number.isInteger(row.version) || row.version < 1) return fail(`${path}.version`, 'Ожидается целое число от 1.');
    data.push({ id: row.id, title: row.title, category: row.category, seats: row.seats, version: row.version });
  }
  return { ok: true, data };
}
