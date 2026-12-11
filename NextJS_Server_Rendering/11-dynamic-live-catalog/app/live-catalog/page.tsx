import { getCourses } from '@/lib/api';
import CatalogSnapshot from '@/components/catalog-snapshot';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const courses = await getCourses({ cache: 'no-store' });
  return <CatalogSnapshot title="Live-каталог" courses={courses} />;
}
