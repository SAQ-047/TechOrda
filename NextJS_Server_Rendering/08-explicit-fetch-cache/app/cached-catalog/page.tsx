import { connection } from 'next/server';
import { getCourses } from '@/lib/api';
import CatalogSnapshot from '@/components/catalog-snapshot';

export default async function Page() {
  await connection();
  const courses = await getCourses({ cache: 'force-cache', next: { revalidate: 10 } });
  return <CatalogSnapshot title="Данные с кэшем на 10 секунд" courses={courses} />;
}
