export interface CourseDTO { course_id: string; course_title: string; seats_available: number }
export interface CourseModel { id: string; title: string; seats: number; available: boolean }
export function parseDTO(value: unknown): CourseDTO | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null;
  if (!('course_id' in value) || typeof value.course_id !== 'string' || value.course_id.trim() === '') return null;
  if (!('course_title' in value) || typeof value.course_title !== 'string' || value.course_title.trim() === '') return null;
  if (!('seats_available' in value) || typeof value.seats_available !== 'number' || !Number.isInteger(value.seats_available) || value.seats_available < 0) return null;
  return { course_id: value.course_id, course_title: value.course_title, seats_available: value.seats_available };
}
export function toModel(dto: Readonly<CourseDTO>): CourseModel {
  return { id: dto.course_id, title: dto.course_title, seats: dto.seats_available, available: dto.seats_available > 0 };
}
