# 04. Metadata карточки курса

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/04-course-metadata) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/b220c29d27f18cbe53634d0fdc900969141bcc18)

Корневой layout задаёт metadata.title с default и template, а также публичное description. generateMetadata карточки на сервере находит тот же курс по id и возвращает только его публичное название. Неизвестный id вызывает notFound() также на этапе metadata. title относится к вкладке браузера и поисковому представлению; он не создаёт видимый h1. Здесь h1 принадлежит общему заголовку каталога, а название карточки показано в h2. Персональные данные, текст исключения и stack в metadata не передаются.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Зависимости устанавливаются один раз из корня `TechOrda`:

```bash
npm ci
```

Production, из папки этого задания:

```bash
npm run build
npm run start
```

Адрес: `http://127.0.0.1:5304/catalog`; дополнительный маршрут — `/about`. Dev-режим: `npm run dev` из этой папки либо `npm run dev:04` из `NextJS_Server_Rendering`. Проверка типов: `npm run typecheck` выполняет `next typegen && tsc --noEmit`. Static export не используется.

Для проверки искусственной ошибки выполните в другом терминале из папки этого задания:

```bash
npm run error:on
```

Откройте `/catalog/react`. Затем отключите ошибку и нажмите «Повторить»:

```bash
npm run error:off
```

Флаг `.lab-error` игнорируется Git и читается при запросе. В Next.js 16.5.1 используем `retry()`: он заново получает серверное содержимое; `reset()` только сбрасывает состояние boundary. [Документация error.tsx](https://nextjs.org/docs/app/api-reference/file-conventions/error).

## Самопроверка

11 декабря 2026 года: `next typegen && tsc --noEmit`, `next build` и проверка через `next start` — **PASS**. Проверены ширина 320 px и отсутствие hydration mismatch.

Две карточки имеют разные title: «React-интерфейсы | TechOrda» и «Типизация данных | TechOrda». Description общее, неизвестная карточка даёт not-found и noindex. Также проверены состояния маршрута, retry, фильтр и redirect.

[Production build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Результаты проверок](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **167 непустых строк**. Не учитываются пустые строки, отдельные комментарии, JSON fixtures, готовый стенд, зависимости и build. Публичный серверный деплой по условию необязателен; для этих отдельных решений до 250 строк приложены исходники и команды запуска.

## Версии

Next.js 16.5.1, React / React DOM 19.3.1, TypeScript 7.0.2, @types/node 24.19.5, @types/react 19.3.3, @types/react-dom 19.3.0. Для стенда — ws 8.18.3, как в условии. Cache Components явно выключены (`cacheComponents: false`); эти шаги импортируют локальный JSON. Проверки TypeScript 7 выполняются поддерживаемым в этой версии Next.js CLI checker. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)

## Исходный код

### app/about/page.tsx

```tsx
export const metadata = { title: 'О проекте' };
export default function About() {
  return <><h1>О проекте</h1><p>Учебный каталог вымышленных курсов TechOrda.</p></>;
}
```

### app/catalog/[id]/error.tsx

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

### app/catalog/[id]/loading.tsx

```tsx
export default function Loading() {
  return <p role="status">Загружаем курсы…</p>;
}
```

### app/catalog/[id]/not-found.tsx

```tsx
import Link from 'next/link';

export default function NotFound() {
  return <section><h2>Курс не найден</h2><Link href="/catalog">Вернуться в каталог</Link></section>;
}
```

### app/catalog/[id]/page.tsx

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { loadCourse, findCourse } from '@/lib/courses';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const course = findCourse((await params).id);
  if (!course) notFound();
  return { title: course.title };
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const course = await loadCourse((await params).id);
  if (!course) notFound();
  return <article><h2>{course.title}</h2><p>Мест: {course.seats}</p><p>Категория: {course.category}</p></article>;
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

### app/catalog/page.tsx

```tsx
import Link from 'next/link';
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
      <ul>{visible.map(course => <li key={course.id}><Link prefetch={false} href={`/catalog/${course.id}`}>{course.title}</Link></li>)}</ul>
    </>
  );
}
```

### app/courses/page.tsx

```tsx
import { redirect } from 'next/navigation';
import { safeReturnTo, type Query } from '@/lib/url';
export default async function Legacy({ searchParams }: { searchParams: Promise<Query> }) {
  redirect(safeReturnTo((await searchParams).returnTo));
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
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Каталог TechOrda', template: '%s | TechOrda' },
  description: 'Учебный каталог вымышленных курсов.',
};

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

### lib/courses.ts

```ts
import 'server-only';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { connection } from 'next/server';
import courses from '@/data/courses.json';

export function findCourse(id: string) {
  return courses.find(course => course.id === id);
}

export async function loadCourse(id: string) {
  await connection();
  await setTimeout(800);
  if (existsSync(path.join(process.cwd(), '.lab-error'))) {
    throw new Error('Artificial course loader failure');
  }
  return findCourse(id);
}
```

### lib/url.ts

```ts
export type Query = Record<string, string | string[] | undefined>;

export function queryWithoutCategory(params: Query): [string, string][] {
  return Object.entries(params).flatMap(([name, value]) => {
    if (name === 'category' || value === undefined) return [];
    return (Array.isArray(value) ? value : [value]).map((item): [string, string] => [name, item]);
  });
}

export function categoryHref(params: Query, category: string) {
  const query = new URLSearchParams(queryWithoutCategory(params));
  query.set('category', category);
  return `/catalog?${query}`;
}

export function safeReturnTo(value: unknown): string {
  const fallback = '/catalog';
  if (typeof value !== 'string' || !value.startsWith('/')) return fallback;
  if (value.includes('//') || value.includes('\\') || /[\x00-\x20\x7f]/.test(value)) return fallback;
  if (/%(?:2f|5c|25|0[0-9a-f]|1[0-9a-f]|7f)/i.test(value)) return fallback;
  try {
    const target = new URL(value, 'https://local.invalid');
    if (target.origin !== 'https://local.invalid' || target.pathname === '/courses') return fallback;
    return target.pathname + target.search + target.hash;
  } catch {
    return fallback;
  }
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

### scripts/set-error.mjs

```javascript
import { writeFile, rm } from 'node:fs/promises';
const mode = process.argv[2];
if (mode !== 'on' && mode !== 'off') throw new Error('Use on or off');
const file = new URL('../.lab-error', import.meta.url);
if (mode === 'on') await writeFile(file, 'enabled');
else await rm(file, { force: true });
console.log(`Artificial course error: ${mode}`);
```

### package.json

```json
{
  "name": "techorda-next-04-course-metadata",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1 --port 5304",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1 --port 5304",
    "typecheck": "next typegen && tsc --noEmit",
    "error:on": "node scripts/set-error.mjs on",
    "error:off": "node scripts/set-error.mjs off"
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

### data/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```
