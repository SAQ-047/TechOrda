import type { Metadata } from 'next';
import CourseCard from '@/components/course-card';
import { notFound } from 'next/navigation';
import { loadCourse, findCourse } from '@/lib/courses';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const course = findCourse((await params).id);
  if (!course) notFound();
  return { title: course.title };
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const course = await loadCourse((await params).id);
  if (!course) notFound();
  return <CourseCard course={course} />;
}
