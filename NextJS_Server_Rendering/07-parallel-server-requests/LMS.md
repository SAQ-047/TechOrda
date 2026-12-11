# 07. Параллельные серверные запросы

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/07-parallel-server-requests) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/e227aa67fb2bb66439fe0bddd59429470cdb6631)

Один серверный загрузчик сравнивает одинаковые GET /courses?delay=700 и /courses/react?delay=700. В режиме parallel оба вызова создаются до await Promise.all; в sequential второй начинается после await первого. Журнал фиксирует start/end/error с относительным временем и идентификатором запуска, также выводится в server log. Результаты показаны только после успешного завершения обоих источников. Любая ошибка пробрасывается в error boundary всей страницы; ошибка не заменяется пустым успешным массивом. Promise.all не отменяет уже начатый второй запрос при отказе первого.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Зависимости устанавливаются один раз из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` подготовьте серверную переменную:

```bash
cp NextJS_Server_Rendering/07-parallel-server-requests/.env.example NextJS_Server_Rendering/07-parallel-server-requests/.env.local
```

В отдельном терминале из `NextJS_Server_Rendering` запустите предоставленный стенд:

```bash
npm run stand
```

Он слушает `http://127.0.0.1:3001`. Стенд скопирован из условия без изменений; его зависимости тоже находятся в корневом node_modules.

Production, из папки этого задания:

```bash
npm run build
npm run start
```

Адрес: `http://127.0.0.1:5307/catalog`; дополнительный маршрут — `/about`. Dev-режим: `npm run dev` из этой папки либо `npm run dev:07` из `NextJS_Server_Rendering`. Проверка типов: `npm run typecheck` выполняет `next typegen && tsc --noEmit`. Static export не используется.

## Сравнение

Одинаковые данные и `delay=700` у обоих источников. Время измеряет загрузчик, а не весь путь браузер/сеть/отрисовка.

| Прогон | Parallel | Sequential |
| --- | --- | --- |
| 1 | 715 мс | 1416 мс |
| 2 | 723 мс | 1417 мс |

Это наблюдения данного production-запуска, а не обещание фиксированного ускорения. Параллельное ожидание перекрывает независимые задержки; не ускоряет каждый запрос само по себе.

URL: `/catalog?strategy=parallel`, `/catalog?strategy=sequential`; для отказа одного источника добавьте `&fail=list` или `&fail=card`. Политика ошибки — вся страница, без частичного успешного результата. Навигация общего layout доступна и при ошибке.

## Самопроверка

11 декабря 2026 года: `next typegen && tsc --noEmit`, `next build` и проверка через `next start` — **PASS**. Проверены ширина 320 px и отсутствие hydration mismatch.

В двух параллельных прогонах оба start предшествуют первому end. Последовательный журнал имеет порядок list:start → list:end → card:start → card:end. Проверены четыре комбинации strategy/fail: ошибка любого источника скрывает оба результата, навигация остаётся доступной.

[Production build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Результаты проверок](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **156 непустых строк**. Не учитываются пустые строки, отдельные комментарии, JSON fixtures, готовый стенд, зависимости и build. Публичный серверный деплой по условию необязателен; для этих отдельных решений до 250 строк приложены исходники и команды запуска.

## Версии

Next.js 16.5.1, React / React DOM 19.3.1, TypeScript 7.0.2, @types/node 24.19.5, @types/react 19.3.3, @types/react-dom 19.3.0. Для стенда — ws 8.18.3, как в условии. Cache Components явно выключены (`cacheComponents: false`); для серверных fetch используется `no-store` без revalidation. Проверки TypeScript 7 выполняются поддерживаемым в этой версии Next.js CLI checker. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)

## Исходный код

### app/about/page.tsx

```tsx
export default function About() {
  return <><h1>О проекте</h1><p>Учебный каталог вымышленных курсов TechOrda.</p></>;
}
```

### app/catalog/error.tsx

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

### app/catalog/layout.tsx

```tsx
import type { ReactNode } from 'react';

export default function CatalogLayout({ children }: { children: ReactNode }) {
  return (
    <section aria-labelledby="catalog-title">
      <h1 id="catalog-title">Каталог курсов</h1>
      {children}
    </section>
  );
}
```

### app/catalog/loading.tsx

```tsx
export default function Loading() {
  return <p role="status">Загружаем курсы…</p>;
}
```

### app/catalog/page.tsx

```tsx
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
            <Link href="/catalog">Каталог</Link>
            <Link href="/about">О проекте</Link>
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
export default function Home() {
  redirect('/catalog');
}
```

### lib/api.ts

```ts
import 'server-only';

export async function getJson(route: string): Promise<unknown> {
  const base = process.env.COURSE_API_URL;
  if (!base) throw new Error('Set COURSE_API_URL on the server');
  const response = await fetch(new URL(route, base), {
    cache: 'no-store',
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error(`Course service HTTP ${response.status}`);
  const data: unknown = await response.json();
  return data;
}
```

### lib/load-page.ts

```ts
import 'server-only';
import { getJson } from './api';
import { parseCourse, parseCourses } from './validation';

export async function loadPage(strategy: string, fail: string | undefined) {
  const began = performance.now();
  const run = crypto.randomUUID().slice(0, 8);
  const events: { source: string; event: string; ms: number }[] = [];
  function log(source: string, event: string) {
    const ms = Math.round(performance.now() - began);
    events.push({ source, event, ms });
    console.log(`[${run} ${strategy}] ${source} ${event} +${ms}ms`);
  }
  async function request<T>(source: string, route: string, parse: (value: unknown) => T): Promise<T> {
    log(source, 'start');
    try {
      const value = parse(await getJson(`${route}?delay=700${fail === source ? '&mode=error' : ''}`));
      log(source, 'end');
      return value;
    } catch (error) {
      log(source, 'error');
      throw error;
    }
  }
  const list = () => request('list', '/courses', parseCourses);
  const card = () => request('card', '/courses/react', parseCourse);
  const [courses, featured] = strategy === 'sequential'
    ? [await list(), await card()]
    : await Promise.all([list(), card()]);
  return { courses, featured, events, elapsed: Math.round(performance.now() - began) };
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
  "name": "techorda-next-07-parallel-server-requests",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1 --port 5307",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1 --port 5307",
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
