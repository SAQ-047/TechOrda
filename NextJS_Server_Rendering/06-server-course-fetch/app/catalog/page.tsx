import Link from 'next/link';
import { connection } from 'next/server';
import { getJson } from '@/lib/api';
import { parseCourses } from '@/lib/validation';

export default async function Catalog({ searchParams }: { searchParams: Promise<{ mode?: string }> }) {
  await connection();
  const mode = (await searchParams).mode;
  const suffix = mode && ['empty', 'invalid', 'error'].includes(mode) ? `?mode=${mode}` : '';
  const courses = parseCourses(await getJson(`/courses${suffix}`));
  return (
    <>
      <nav aria-label="Локальные сценарии">
        <Link href="/catalog">Корректные данные</Link>
        <Link href="/catalog?mode=empty">Пустой список</Link>
        <Link href="/catalog?mode=invalid">Повреждённые данные</Link>
        <Link href="/catalog?mode=error">HTTP 500</Link>
      </nav>
      {courses.length ? <ul>{courses.map(course => <li key={course.id}>{course.title} — мест: {course.seats}</li>)}</ul> : <p>Курсов пока нет</p>}
    </>
  );
}
