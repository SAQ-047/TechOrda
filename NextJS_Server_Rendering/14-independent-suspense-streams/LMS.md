# 14. Независимые секции Suspense

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/14-independent-suspense-streams) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/9204a663a5db0482e87edbdb10b3a0746e39ce84)

Страница сразу возвращает заголовок и две отдельные Suspense-границы. Независимые async Server Components сами запускают GET /courses с delay=200 и delay=1800, без общего await выше границ. Fallback различимы по секциям. Журнал фиксирует start/end/error одного запуска. Ошибка источника превращается в отдельное сообщение этой секции и не выдаётся за loading или успешный пустой ответ; соседняя секция остаётся доступной. Время появления в браузере зависит также от транспорта, буферизации, JavaScript и планирования React, поэтому точный визуальный интервал не обещается.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` скопируйте серверный адрес:

```bash
cp NextJS_Server_Rendering/14-independent-suspense-streams/.env.example NextJS_Server_Rendering/14-independent-suspense-streams/.env.local
```

В отдельном терминале из `NextJS_Server_Rendering`:

```bash
npm run stand
```

Данные этого шага запрашиваются на runtime; для production-проверки стенд должен работать.

Production, из папки этого задания; Next.js перед очисткой должен быть остановлен:

```bash
rm -rf .next
npm run build
npm run start
```

Базовый адрес: `http://127.0.0.1:5314`. Маршруты: `/stream-catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:14` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Streaming

```bash
curl --no-buffer http://127.0.0.1:5314/stream-catalog
```

В конкретном прямом HTTP-запросе заголовок и два fallback получены через 114 мс, готовая быстрая секция — через 332 мс, медленная — через 1926 мс. Это измерения данного запуска, а не гарантированный визуальный интервал. Браузерная проверка подтвердила одновременную видимость готовой быстрой секции и fallback медленной.

| Источник | Событие | От начала server render |
| --- | --- | --- |
| fast | start | 0 мс |
| slow | start | 4 мс |
| fast | end | 303 мс |
| slow | end | 1891 мс |

Оба start предшествуют первому end. Для ошибок используйте `/stream-catalog?fail=fast` и `?fail=slow`: неуспешная секция показывает error, соседняя завершается независимо. Полный журнал прихода HTTP chunks сохранён в verification.json. Прокси/браузер могут объединять chunks; Suspense не обещает показ ровно на отметке 200 или 1800 мс.

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **134 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [Streaming](https://nextjs.org/docs/app/guides/streaming)

## Исходный код

### app/about/page.tsx

```tsx
export default function About() {
  return <><h1>О лаборатории</h1><p>14. Независимые секции Suspense. Вымышленные данные, локальная проверка Next.js.</p></>;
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
            <Link prefetch={false} href="/stream-catalog">Потоковый каталог</Link>
            <Link prefetch={false} href="/about">О лаборатории</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
```

### app/page.tsx

```tsx
import { redirect } from 'next/navigation';
export default function Home() { redirect('/stream-catalog'); }
```

### app/stream-catalog/page.tsx

```tsx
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

### components/course-section.tsx

```tsx
import { getCourses } from '@/lib/api';
import CourseList from './course-list';

export default async function CourseSection({ name, delay, failed, run, began }: { name: 'fast' | 'slow'; delay: number; failed: boolean; run: string; began: number }) {
  const label = name === 'fast' ? 'Быстрая секция' : 'Медленная секция';
  const log = (event: string) => console.log(JSON.stringify({ run, section: name, event, ms: Math.round(performance.now() - began), delay }));
  log('start');
  try {
    const courses = await getCourses({ cache: 'no-store' }, `?delay=${delay}${failed ? '&mode=error' : ''}`);
    log('end');
    return <section data-stream-section={name} aria-label={label}><h2>{label}</h2><CourseList courses={courses} /></section>;
  } catch {
    log('error');
    return <section role="alert" data-error-section={name} aria-label={`Ошибка: ${label}`}><h2>{label}: ошибка источника</h2><p>Источник недоступен. Повторите запрос страницы.</p></section>;
  }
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
  "name": "techorda-next-14-independent-suspense-streams",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1 --port 5314",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1 --port 5314",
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
