import fixture from '@/data/courses.json';
import { parseCourses } from '@/lib/validation';
import CatalogSnapshot from '@/components/catalog-snapshot';

export const dynamic = 'force-static';
export const revalidate = false;

export default function Page() {
  return <CatalogSnapshot title="Статический справочник" courses={parseCourses(fixture)} />;
}
