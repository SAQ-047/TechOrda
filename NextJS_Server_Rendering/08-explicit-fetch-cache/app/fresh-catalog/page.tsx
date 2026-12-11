import { connection } from 'next/server';
import { getCourses } from '@/lib/api';
import CatalogSnapshot from '@/components/catalog-snapshot';

export default async function Page() {
  await connection();
  const courses = await getCourses({ cache: 'no-store' });
  return <CatalogSnapshot title="Каталог без кэша" courses={courses} />;
}
