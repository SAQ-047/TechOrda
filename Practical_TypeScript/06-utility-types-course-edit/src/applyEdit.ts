import type { Course } from './model';
export type CoursePreview = Pick<Course, 'id' | 'title' | 'seats'>;
export type CourseEdit = Partial<Pick<Course, 'title' | 'seats'>>;
export function applyEdit<E extends CourseEdit>(course: Readonly<Course>, edit: E & Record<Exclude<keyof E, keyof CourseEdit>, never>): Course {
  return { ...course, title: edit.title ?? course.title, seats: edit.seats ?? course.seats };
}
