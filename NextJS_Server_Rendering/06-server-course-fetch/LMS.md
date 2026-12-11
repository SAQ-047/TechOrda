# 06. Загрузка данных в Server Component

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/06-server-course-fetch) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/0c81c6cd9b32c97c87dc4c4c30e2ea7bd1149993)

Server Component /catalog ожидает getJson, проверяет response.ok и передаёт JSON как unknown в parseCourses. Проверяются все обязательные поля, категория и целочисленные seats/version; массив принимается только целиком. Единственный адрес источника читается в server-only модуле из COURSE_API_URL, без NEXT_PUBLIC. fetch использует cache: no-store и timeout 4 секунды. Пустой массив даёт empty state; HTTP 500, невалидный JSON-контракт и остановка стенда попадают в error boundary. connection() выполняется до обращения к backend, поэтому build не требует работающего стенда.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Зависимости устанавливаются один раз из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` подготовьте серверную переменную:

```bash
cp NextJS_Server_Rendering/06-server-course-fetch/.env.example NextJS_Server_Rendering/06-server-course-fetch/.env.local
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

Адрес: `http://127.0.0.1:5306/catalog`; дополнительный маршрут — `/about`. Dev-режим: `npm run dev` из этой папки либо `npm run dev:06` из `NextJS_Server_Rendering`. Проверка типов: `npm run typecheck` выполняет `next typegen && tsc --noEmit`. Static export не используется.

## Прямой HTTP-запрос

```bash
curl --silent --show-error http://127.0.0.1:5306/catalog
```

[Сохранённый фрагмент HTTP-ответа](evidence/http-catalog.txt) содержит `<li>React-интерфейсы...` и остальные курсы. Backend запрашивает сервер Next.js; браузер получает HTML/RSC и не обязан обращаться к backend самостоятельно. При streaming HTML может содержать loading и последующие пакеты содержимого. После начала streaming заголовок HTTP 200 сам по себе не доказывает успех данных — error boundary проверяется отдельно. Backend URL не попадает в клиентские chunks.

Сценарии: `/catalog?mode=empty`, `?mode=invalid`, `?mode=error`. Для остановки стенда — Ctrl+C в его терминале; затем повторный `npm run stand` и кнопка «Повторить».

## Самопроверка

11 декабря 2026 года: `next typegen && tsc --noEmit`, `next build` и проверка через `next start` — **PASS**. Проверены ширина 320 px и отсутствие hydration mismatch.

Прямой HTTP-ответ /catalog содержит HTML списка курсов. В браузере нет запросов к порту backend 3001. Проверены пустой/повреждённый fixture и HTTP 500; при ошибке не показан успешный список. Остановка стенда даёт error state за 125 мс в этом прогоне; после повторного запуска retry восстанавливает список.

[Production build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Результаты проверок](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **124 непустых строк**. Не учитываются пустые строки, отдельные комментарии, JSON fixtures, готовый стенд, зависимости и build. Публичный серверный деплой по условию необязателен; для этих отдельных решений до 250 строк приложены исходники и команды запуска.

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
import { getJson } from '@/lib/api';
import { parseCourses } from '@/lib/validation';

export default async function Catalog({ searchParams }: { searchParams: Promise<{ mode?: string }> }) {
  await connection();
  const mode = (await searchParams).mode;
  const suffix = mode && ['empty', 'invalid', 'error'].includes(mode) ? `?mode=${mode}` : '';
  const courses = parseCourses(await getJson(`/courses${suffix}`));
  return (
    <>
      <nav aria-label="Локальные сценарии">
        <Link href="/catalog">Корректные данные</Link>
        <Link href="/catalog?mode=empty">Пустой список</Link>
        <Link href="/catalog?mode=invalid">Повреждённые данные</Link>
        <Link href="/catalog?mode=error">HTTP 500</Link>
      </nav>
      {courses.length ? <ul>{courses.map(course => <li key={course.id}>{course.title} — мест: {course.seats}</li>)}</ul> : <p>Курсов пока нет</p>}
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
  "name": "techorda-next-06-server-course-fetch",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1 --port 5306",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1 --port 5306",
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
