import Link from 'next/link';
import { connection } from 'next/server';
import { loadPage } from '@/lib/load-page';

export default async function Catalog({ searchParams }: { searchParams: Promise<{ strategy?: string; fail?: string }> }) {
  await connection();
  const query = await searchParams;
  const strategy = query.strategy === 'sequential' ? 'sequential' : 'parallel';
  const data = await loadPage(strategy, query.fail);
  return (
    <>
      <nav aria-label="Режим запросов">
        <Link prefetch={false} href="/catalog?strategy=parallel">Параллельно</Link>
        <Link prefetch={false} href="/catalog?strategy=sequential">Последовательно</Link>
        <Link prefetch={false} href={`/catalog?strategy=${strategy}&fail=list`}>Ошибка списка</Link>
        <Link prefetch={false} href={`/catalog?strategy=${strategy}&fail=card`}>Ошибка карточки</Link>
      </nav>
      <p>Режим: {strategy}; время загрузчика: <output aria-label="Время загрузчика">{data.elapsed}</output> мс</p>
      <section aria-label="Список"><h2>Все курсы</h2><ul>{data.courses.map(course => <li key={course.id}>{course.title}</li>)}</ul></section>
      <section aria-label="Карточка"><h2>{data.featured.title}</h2><p>Мест: {data.featured.seats}</p></section>
      <pre aria-label="Журнал запросов">{JSON.stringify(data.events, null, 2)}</pre>
    </>
  );
}
