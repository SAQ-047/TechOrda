import { notFound } from 'next/navigation';
import { loadCourse } from '@/lib/courses';

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const course = await loadCourse((await params).id);
  if (!course) notFound();
  return <article><h2>{course.title}</h2><p>Мест: {course.seats}</p><p>Категория: {course.category}</p></article>;
}
