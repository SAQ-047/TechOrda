# 09. Инвалидация каталога по тегу

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/09-tag-cache-invalidation) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/3b91a2b4413a3ab70ae8dc978d60ff24a40be72f)

Чтение каталога явно кэшируется и помечается тегом catalog-courses. Только локальный POST /api/invalidate вызывает `revalidateTag(COURSES_TAG, 'max')` с двухаргументной сигнатурой Next.js 16.5.1. Выбран profile max: следующий запрос может вернуть старый результат и запустить обновление; последующий запрос после завершения получит свежие данные. Обработчик проверяет INVALIDATION_SECRET из окружения сервера. Секрет не передаётся в props, URL, клиентский JavaScript или ответ API. Значение тега фиксировано на сервере. GET не реализован и возвращает 405; неавторизованный POST — 403. Обычная GET-навигация кэш не инвалидирует.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` скопируйте серверный адрес:

```bash
cp NextJS_Server_Rendering/09-tag-cache-invalidation/.env.example NextJS_Server_Rendering/09-tag-cache-invalidation/.env.local
```

В отдельном терминале из `NextJS_Server_Rendering`:

```bash
npm run stand
```

Данные этого шага запрашиваются на runtime; для production-проверки стенд должен работать.

Перед запуском Next.js задайте локальный секрет в окружении его процесса (Bash, ввод скрыт):

```bash
read -rs -p "INVALIDATION_SECRET: " INVALIDATION_SECRET
export INVALIDATION_SECRET
```

Значение остаётся в окружении терминала и не сохраняется в Git. Для команды invalidation в другом терминале задайте тот же секрет тем же способом.

Production, из папки этого задания; Next.js перед очисткой должен быть остановлен:

```bash
rm -rf .next
npm run build
npm run start
```

Для чистого сравнения удаляется только сгенерированная .next: Data Cache может переживать обычный rebuild. Исходники и fixture сохраняются.

Базовый адрес: `http://127.0.0.1:5309`. Маршруты: `/catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:09` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Сценарий изменения источника

Сначала запросите страницу и зафиксируйте старое название. Затем измените только backend:

```bash
curl --request PATCH http://127.0.0.1:3001/courses/react --header 'Content-Type: application/json' --data '{"title":"React — новое название"}'
curl --silent --show-error http://127.0.0.1:3001/courses/react
```

Это свежий ответ backend. Отдельно проверяйте HTML соответствующего маршрута новым HTTP-запросом. Не считайте клиентский переход из Router Cache доказательством server cache; в браузере используйте полную перезагрузку.

После PATCH и фиксации старого результата вызовите из папки задания:

```bash
npm run invalidate
```

CLI читает INVALIDATION_SECRET из окружения и отправляет POST с Authorization header. Сервер возвращает только имя тега и профиль, без секрета. При отсутствии серверного секрета возвращается 503. Затем запросите `/catalog`: при profile max первый ответ может остаться старым. Дождитесь завершения фонового обновления и повторите запрос; открытую страницу перезагрузите. Route Handler не отправляет обновление в уже открытый браузер автоматически.

| Этап | Источник | Название | Кэш страницы |
| --- | --- | --- | --- |
| До изменения | /catalog | React-интерфейсы | — |
| После PATCH | backend | React — тег обновлён 09 | — |
| До invalidation | /catalog | React-интерфейсы | — |
| После GET /about, GET invalidation и неверного POST | /catalog | React-интерфейсы | — |
| Первый запрос после POST | /catalog | React-интерфейсы | — |
| После фонового обновления | /catalog | React — тег обновлён 09 | — |

Проверено: GET /api/invalidate — **405**, POST с неверным секретом — **403**, корректный CLI POST — **200**. [Результат CLI](evidence/invalidation-command.txt).

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **143 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag)

## Исходный код

### app/about/page.tsx

```tsx
export default function About() {
  return <><h1>О лаборатории</h1><p>09. Инвалидация каталога по тегу. Вымышленные данные, локальная проверка Next.js.</p></>;
}
```

### app/api/invalidate/route.ts

```ts
import { revalidateTag } from 'next/cache';
import { COURSES_TAG } from '@/lib/cache-tag';

export async function POST(request: Request) {
  const secret = process.env.INVALIDATION_SECRET;
  if (!secret) return Response.json({ error: 'Server is not configured' }, { status: 503 });
  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }
  revalidateTag(COURSES_TAG, 'max');
  return Response.json({ revalidated: COURSES_TAG, profile: 'max' }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
```

### app/catalog/page.tsx

```tsx
import { connection } from 'next/server';
import { getCourses } from '@/lib/api';
import { COURSES_TAG } from '@/lib/cache-tag';
import CatalogSnapshot from '@/components/catalog-snapshot';

export default async function Page() {
  await connection();
  const courses = await getCourses({ cache: 'force-cache', next: { tags: [COURSES_TAG] } });
  return <CatalogSnapshot title="Каталог с тегом" courses={courses} />;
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
            <Link prefetch={false} href="/catalog">Каталог с тегом</Link>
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
export default function Home() { redirect('/catalog'); }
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

### lib/cache-tag.ts

```ts
export const COURSES_TAG = 'catalog-courses';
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

### scripts/invalidate.mjs

```javascript
const secret = process.env.INVALIDATION_SECRET;
if (!secret) throw new Error('Set INVALIDATION_SECRET in this terminal');
const response = await fetch('http://127.0.0.1:5309/api/invalidate', {
  method: 'POST', headers: { Authorization: `Bearer ${secret}` },
});
console.log(response.status, await response.text());
if (!response.ok) process.exitCode = 1;
```

### package.json

```json
{
  "name": "techorda-next-09-tag-cache-invalidation",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1 --port 5309",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1 --port 5309",
    "typecheck": "next typegen && tsc --noEmit",
    "invalidate": "node scripts/invalidate.mjs"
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
