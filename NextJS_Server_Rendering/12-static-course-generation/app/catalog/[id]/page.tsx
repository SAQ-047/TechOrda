import { notFound } from 'next/navigation';
import courses from '@/data/courses.json';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return courses.map(course => ({ id: course.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = courses.find(item => item.id === id);
  if (!course) notFound();
  return <article><h1 data-course-title={course.id}>{course.title}</h1><p>Мест: {course.seats}; версия: {course.version}</p></article>;
}
