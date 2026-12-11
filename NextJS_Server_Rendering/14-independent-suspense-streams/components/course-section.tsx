import { getCourses } from '@/lib/api';
import CourseList from './course-list';

export default async function CourseSection({ name, delay, failed, run, began }: { name: 'fast' | 'slow'; delay: number; failed: boolean; run: string; began: number }) {
  const label = name === 'fast' ? 'Быстрая секция' : 'Медленная секция';
  const log = (event: string) => console.log(JSON.stringify({ run, section: name, event, ms: Math.round(performance.now() - began), delay }));
  log('start');
  try {
    const courses = await getCourses({ cache: 'no-store' }, `?delay=${delay}${failed ? '&mode=error' : ''}`);
    log('end');
    return <section data-stream-section={name} aria-label={label}><h2>{label}</h2><CourseList courses={courses} /></section>;
  } catch {
    log('error');
    return <section role="alert" data-error-section={name} aria-label={`Ошибка: ${label}`}><h2>{label}: ошибка источника</h2><p>Источник недоступен. Повторите запрос страницы.</p></section>;
  }
}
