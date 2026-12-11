import { Suspense } from 'react';
import CourseSection from '@/components/course-section';

export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ fail?: string }> }) {
  const { fail } = await searchParams;
  const run = crypto.randomUUID().slice(0, 8);
  const began = performance.now();
  return (
    <>
      <h1>Потоковый каталог</h1>
      <Suspense fallback={<p role="status" data-pending="fast">Загружаем быструю секцию…</p>}>
        <CourseSection name="fast" delay={200} failed={fail === 'fast'} run={run} began={began} />
      </Suspense>
      <Suspense fallback={<p role="status" data-pending="slow">Загружаем медленную секцию…</p>}>
        <CourseSection name="slow" delay={1800} failed={fail === 'slow'} run={run} began={began} />
      </Suspense>
    </>
  );
}
