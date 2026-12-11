import Link from 'next/link';
import courses from '@/data/courses.json';
export default function Catalog() {
  return <ul>{courses.map(course => (
    <li key={course.id}><Link prefetch={false} href={`/catalog/${course.id}`}>{course.title}</Link></li>
  ))}</ul>;
}
