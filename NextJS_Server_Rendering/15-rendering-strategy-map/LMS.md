# 15. Карта стратегий рендеринга

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/15-rendering-strategy-map) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/f94187fd525f3ddfdfa6568e21be2345b02535d6)

Три маршрута выбирают стратегию по свойствам данных. /reference использует стабильный локальный fixture и формируется при build. /catalog читает backend и допускает краткое устаревание через ISR 10 секунд. /live-catalog читает backend на каждом запросе без общего кэша. Главная страница показывает карту источников, допустимого устаревания, момента чтения и обновления. PATCH backend не изменяет отдельный локальный fixture справки; для обновления справки нужны изменение её источника и build. Авторизация не добавлялась.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` скопируйте серверный адрес:

```bash
cp NextJS_Server_Rendering/15-rendering-strategy-map/.env.example NextJS_Server_Rendering/15-rendering-strategy-map/.env.local
```

В отдельном терминале из `NextJS_Server_Rendering`:

```bash
npm run stand
```

Для этого шага стенд должен работать **до build**, потому что статический каталог читает данные при сборке.

Production, из папки этого задания; Next.js перед очисткой должен быть остановлен:

```bash
rm -rf .next
npm run build
npm run start
```

Для чистого сравнения удаляется только сгенерированная .next: Data Cache может переживать обычный rebuild. Исходники и fixture сохраняются.

Базовый адрес: `http://127.0.0.1:5315`. Маршруты: `/`, `/reference`, `/catalog`, `/live-catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:15` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Сценарий изменения источника

Сначала запросите страницу и зафиксируйте старое название. Затем измените только backend:

```bash
curl --request PATCH http://127.0.0.1:3001/courses/react --header 'Content-Type: application/json' --data '{"title":"React — новое название"}'
curl --silent --show-error http://127.0.0.1:3001/courses/react
```

Это свежий ответ backend. Отдельно проверяйте HTML соответствующего маршрута новым HTTP-запросом. Не считайте клиентский переход из Router Cache доказательством server cache; в браузере используйте полную перезагрузку.

## Карта

| Маршрут | Источник | Допустимость устаревания | Момент чтения | Обновление |
| --- | --- | --- | --- | --- |
| /reference | Локальный courses.json | До изменения справочного содержимого | Build | Изменить fixture и выполнить build |
| /catalog | GET /courses | Краткое устаревание допустимо | Build и ISR после 10 с | Новый запрос запускает регенерацию; следующий получает обновление |
| /live-catalog | GET /courses | Общий старый снимок недопустим | Каждый запрос | Новый HTTP-запрос без общего кэша |

| Этап | Источник | Название | Кэш страницы |
| --- | --- | --- | --- |
| До PATCH | /reference | React-интерфейсы | HIT |
| До PATCH | /catalog | React-интерфейсы | HIT |
| До PATCH | /live-catalog | React-интерфейсы | — |
| После PATCH | backend | React — карта стратегий 15 | — |
| Сразу после PATCH | /reference | React-интерфейсы | HIT |
| До истечения интервала | /catalog | React-интерфейсы | HIT |
| Сразу после PATCH | /live-catalog | React — карта стратегий 15 | — |
| Первый после интервала | /catalog | React-интерфейсы | STALE |
| После ISR | /catalog | React — карта стратегий 15 | HIT |
| После ISR каталога | /reference | React-интерфейсы | HIT |

Справка осталась прежней из-за отдельного локального источника, а не потому, что backend PATCH «не сработал». Для этого источника обновление — редкое редактирование fixture и rebuild; live-каталог отражает изменяемые данные каждого запроса, а обычному каталогу подходит короткое устаревание.

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **157 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [Выбор стратегий кэша](https://nextjs.org/docs/app/guides/caching-without-cache-components)

## Исходный код

### app/about/page.tsx

```tsx
export default function About() {
  return <><h1>О лаборатории</h1><p>15. Карта стратегий рендеринга. Вымышленные данные, локальная проверка Next.js.</p></>;
}
```

### app/catalog/page.tsx

```tsx
import { getCourses } from '@/lib/api';
import CatalogSnapshot from '@/components/catalog-snapshot';

export const dynamic = 'force-static';
export const revalidate = 10;

export default async function Page() {
  const courses = await getCourses({ cache: 'force-cache', next: { revalidate: 10 } });
  return <CatalogSnapshot title="Каталог с ISR" courses={courses} />;
}
```

### app/error.tsx

```tsx
'use client';

export default function ErrorBoundary({ retry }: { retry: () => void }) {
  return (
    <section role="alert">
      <h2>Не удалось загрузить данные</h2>
      <p>Проверьте источник данных и повторите попытку.</p>
      <button type="button" onClick={() => retry()}>Повторить</button>
    </section>
  );
}
```

### app/globals.css

```css
* { box-sizing: border-box; }
body { margin: 0 auto; padding: 1rem; max-width: 60rem; font: 1rem/1.6 system-ui, sans-serif; color: #182430; background: #f8fafc; }
header, nav, .filters { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; }
header { border-bottom: 1px solid #bac5cf; padding-bottom: 1rem; }
main { padding: 1rem 0; }
section, article, form { min-width: 0; overflow-wrap: anywhere; }
article { padding: 1rem; margin: 1rem 0; border: 1px solid #bac5cf; border-radius: .4rem; }
a { color: #075a9c; }
button { font: inherit; padding: .35rem .7rem; cursor: pointer; }
:focus-visible { outline: 3px solid #a44400; outline-offset: 3px; }
pre { white-space: pre-wrap; overflow-wrap: anywhere; }
[role="alert"] { padding: 1rem; border: 2px solid #a52626; }
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: .5rem; border: 1px solid #bac5cf; text-align: left; vertical-align: top; }
```

### app/layout.tsx

```tsx
import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header>
          <strong>TechOrda</strong>
          <nav aria-label="Основная навигация">
            <Link prefetch={false} href="/">Карта</Link>
            <Link prefetch={false} href="/reference">Справка</Link>
            <Link prefetch={false} href="/catalog">Каталог с ISR</Link>
            <Link prefetch={false} href="/live-catalog">Live-каталог</Link>
            <Link prefetch={false} href="/about">О лаборатории</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
```

### app/live-catalog/page.tsx

```tsx
import { getCourses } from '@/lib/api';
import CatalogSnapshot from '@/components/catalog-snapshot';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const courses = await getCourses({ cache: 'no-store' });
  return <CatalogSnapshot title="Live-каталог" courses={courses} />;
}
```

### app/page.tsx

```tsx
import Link from 'next/link';

const rows = [
  ['/reference', 'Локальный courses.json', 'Допустимо до изменения справки', 'Во время build', 'Изменить fixture и выполнить build'],
  ['/catalog', 'GET /courses', 'Краткое устаревание допустимо', 'Build и запросы после 10 секунд', 'Следующий запрос запускает ISR; затем свежий результат'],
  ['/live-catalog', 'GET /courses', 'Общий старый снимок недопустим', 'Каждый HTTP-запрос', 'Новый запрос без общего кэша'],
];

export default function StrategyMap() {
  return (
    <>
      <h1>Карта стратегий рендеринга</h1>
      <div className="table-wrap"><table>
        <thead><tr>{['Маршрут', 'Источник', 'Устаревание', 'Когда читаем', 'Обновление'].map(title => <th key={title} scope="col">{title}</th>)}</tr></thead>
        <tbody>{rows.map(([route, ...cells]) => <tr key={route}><th scope="row"><Link prefetch={false} href={route || '/'}>{route}</Link></th>{cells.map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
      </table></div>
    </>
  );
}
```

### app/reference/page.tsx

```tsx
import fixture from '@/data/courses.json';
import { parseCourses } from '@/lib/validation';
import CatalogSnapshot from '@/components/catalog-snapshot';

export const dynamic = 'force-static';
export const revalidate = false;

export default function Page() {
  return <CatalogSnapshot title="Статический справочник" courses={parseCourses(fixture)} />;
}
```

### components/catalog-snapshot.tsx

```tsx
import 'server-only';
import type { Course } from '@/lib/validation';
import CourseList from './course-list';

export default function CatalogSnapshot({ title, courses }: { title: string; courses: Course[] }) {
  const stamp = new Date().toISOString();
  return (
    <section>
      <h1>{title}</h1>
      <p>Снимок страницы: <time data-rendered-at={stamp} dateTime={stamp}>{stamp}</time></p>
      <CourseList courses={courses} />
    </section>
  );
}
```

### components/course-list.tsx

```tsx
import 'server-only';
import type { Course } from '@/lib/validation';

export default function CourseList({ courses }: { courses: Course[] }) {
  if (!courses.length) return <p>Курсов пока нет</p>;
  return <ul>{courses.map(course => (
    <li key={course.id} data-course-id={course.id}>
      <strong data-course-title={course.id}>{course.title}</strong> — мест: {course.seats}; версия: {course.version}
    </li>
  ))}</ul>;
}
```

### lib/api.ts

```ts
import 'server-only';
import { parseCourses } from './validation';

export async function getCourses(options: RequestInit, query = '') {
  const base = process.env.COURSE_API_URL;
  if (!base) throw new Error('Set COURSE_API_URL on the server');
  const response = await fetch(new URL(`/courses${query}`, base), {
    ...options,
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error(`Course service HTTP ${response.status}`);
  const data: unknown = await response.json();
  return parseCourses(data);
}
```

### lib/validation.ts

```ts
export interface Course {
  id: string;
  title: string;
  category: 'frontend' | 'fullstack' | 'quality';
  seats: number;
  version: number;
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseCourse(value: unknown, at = 'course'): Course {
  if (!record(value)) throw new Error(`${at}: expected an object`);
  const { id, title, category, seats, version } = value;
  if (typeof id !== 'string' || !id.trim()) throw new Error(`${at}.id: expected a nonempty string`);
  if (typeof title !== 'string' || !title.trim()) throw new Error(`${at}.title: expected a nonempty string`);
  if (category !== 'frontend' && category !== 'fullstack' && category !== 'quality') throw new Error(`${at}.category: unknown category`);
  if (typeof seats !== 'number' || !Number.isInteger(seats) || seats < 0) throw new Error(`${at}.seats: expected an integer >= 0`);
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) throw new Error(`${at}.version: expected an integer >= 1`);
  return { id, title, category, seats, version };
}

export function parseCourses(value: unknown): Course[] {
  if (!Array.isArray(value)) throw new Error('courses: expected an array');
  const rows: unknown[] = value;
  return rows.map((row, index) => parseCourse(row, `courses[${index}]`));
}
```

### next.config.ts

```ts
import type { NextConfig } from 'next';
import path from 'node:path';
const config: NextConfig = {
  cacheComponents: false,
  turbopack: { root: path.resolve(import.meta.dirname, '../..') },
};
export default config;
```

### package.json

```json
{
  "name": "techorda-next-15-rendering-strategy-map",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1 --port 5315",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1 --port 5315",
    "typecheck": "next typegen && tsc --noEmit"
  }
}
```

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": [
      "dom",
      "dom.iterable",
      "esnext"
    ],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "noUncheckedIndexedAccess": true
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": [
    "node_modules"
  ]
}
```

### .env.example

```plaintext
COURSE_API_URL=http://127.0.0.1:3001
```

### data/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```
