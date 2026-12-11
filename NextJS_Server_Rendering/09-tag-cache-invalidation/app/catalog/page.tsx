import { connection } from 'next/server';
import { getCourses } from '@/lib/api';
import { COURSES_TAG } from '@/lib/cache-tag';
import CatalogSnapshot from '@/components/catalog-snapshot';

export default async function Page() {
  await connection();
  const courses = await getCourses({ cache: 'force-cache', next: { tags: [COURSES_TAG] } });
  return <CatalogSnapshot title="Каталог с тегом" courses={courses} />;
}
