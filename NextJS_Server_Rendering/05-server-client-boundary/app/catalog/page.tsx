import Link from 'next/link';
import CourseCard from '@/components/course-card';
import courses from '@/data/courses.json';
import { categoryHref, queryWithoutCategory, type Query } from '@/lib/url';

export default async function Catalog({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const categories = ['frontend', 'fullstack', 'quality'];
  const category = typeof query.category === 'string' && categories.includes(query.category) ? query.category : '';
  const visible = courses.filter(course => !category || course.category === category);
  return (
    <>
      <div className="filters">
        <nav aria-label="Категории">
          {categories.map(value => <Link key={value} href={categoryHref(query, value)} aria-current={category === value ? 'page' : undefined}>{value}</Link>)}
        </nav>
        <form action="/catalog" method="get">
          {queryWithoutCategory(query).map(([name, value], index) => <input key={`${name}-${index}`} type="hidden" name={name} value={value} />)}
          <button type="submit">Сбросить категорию</button>
        </form>
      </div>
      <p>Категория: {category || 'все'}</p>
      <div>{visible.map(course => <CourseCard key={course.id} course={course} />)}</div>
    </>
  );
}
