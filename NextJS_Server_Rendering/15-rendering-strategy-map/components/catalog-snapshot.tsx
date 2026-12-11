import 'server-only';
import type { Course } from '@/lib/validation';
import CourseList from './course-list';

export default function CatalogSnapshot({ title, courses }: { title: string; courses: Course[] }) {
  const stamp = new Date().toISOString();
  return (
    <section>
      <h1>{title}</h1>
      <p>Снимок страницы: <time data-rendered-at={stamp} dateTime={stamp}>{stamp}</time></p>
      <CourseList courses={courses} />
    </section>
  );
}
