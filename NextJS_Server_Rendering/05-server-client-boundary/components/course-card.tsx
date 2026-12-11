import 'server-only';
import Link from 'next/link';
import type courses from '@/data/courses.json';
import FavoriteButton from './favorite-button';

export default function CourseCard({ course }: { course: (typeof courses)[number] }) {
  return (
    <article>
      <h2><Link prefetch={false} href={`/catalog/${course.id}`}>{course.title}</Link></h2>
      <p>Мест: {course.seats}</p>
      <FavoriteButton id={course.id} title={course.title} />
    </article>
  );
}
