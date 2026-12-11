import 'server-only';
import type { Course } from '@/lib/validation';

export default function CourseList({ courses }: { courses: Course[] }) {
  if (!courses.length) return <p>Курсов пока нет</p>;
  return <ul>{courses.map(course => (
    <li key={course.id} data-course-id={course.id}>
      <strong data-course-title={course.id}>{course.title}</strong> — мест: {course.seats}; версия: {course.version}
    </li>
  ))}</ul>;
}
