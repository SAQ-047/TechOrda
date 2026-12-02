import type { Course } from './model';
export interface CourseCardProps {
  course: Course;
  selectedId: string | null;
  onSelect: (id: string) => void;
}
export function CourseCard({ course, selectedId, onSelect }: CourseCardProps) {
  return <article>
    <h2>{course.title}</h2>
    <p>{course.category}; мест: {course.seats}; версия: {course.version}.</p>
    <button type="button" aria-pressed={selectedId === course.id} onClick={() => onSelect(course.id)}>Выбрать</button>
  </article>;
}
