import { getCourses } from '@/lib/api';
import CatalogSnapshot from '@/components/catalog-snapshot';

export const dynamic = 'force-static';
export const revalidate = 10;

export default async function Page() {
  const courses = await getCourses({ cache: 'force-cache', next: { revalidate: 10 } });
  return <CatalogSnapshot title="Каталог с ISR" courses={courses} />;
}
