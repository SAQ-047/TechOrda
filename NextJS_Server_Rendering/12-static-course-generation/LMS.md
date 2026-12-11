# 12. Статические карточки курсов

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/12-static-course-generation) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/b92ba924960a7b65512a1cc97ac7a90ab86ff5a9)

generateStaticParams возвращает четыре id из локального courses.json. dynamic: force-static, dynamicParams: false и revalidate: false совместимы с выключенными Cache Components. Карточки создаются при build. Изменение только исходного JSON не меняет уже собранную карточку; нужна новая сборка и запуск её результата. Выбранная политика неизвестного id — 404 для пути, не сгенерированного при build. Страницы не используют auth, cookies или backend. После эксперимента исходный fixture восстановлен и финальная сборка повторена, чтобы checkout оставался воспроизводимым.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Production, из папки этого задания; Next.js перед очисткой должен быть остановлен:

```bash
rm -rf .next
npm run build
npm run start
```

Базовый адрес: `http://127.0.0.1:5312`. Маршруты: `/catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:12` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Эксперимент с fixture

1. Выполнить build/start и открыть `/catalog/react`.
2. Изменить только title React в `data/courses.json`, не пересобирая приложение, и запросить карточку снова.
3. Остановить Next.js, выполнить новый build/start и запросить тот же URL.

| Этап | Источник | Название | Кэш страницы |
| --- | --- | --- | --- |
| Исходная сборка | /catalog/react | React-интерфейсы | HIT |
| Fixture изменён, rebuild ещё не выполнен | /catalog/react | React-интерфейсы | HIT |
| После rebuild | /catalog/react | React — новый статический снимок 12 | HIT |
| Итоговый восстановленный fixture и build | /catalog/react | React-интерфейсы | HIT |

Неизвестный `/catalog/not-generated` проверен прямым HTTP-запросом: **404**. Новые id также требуют изменения fixture и новой сборки. [Build с изменённым fixture](evidence/production-build-changed-fixture.txt) · [Финальный build с восстановленным fixture](evidence/production-build-restored-fixture.txt).

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **64 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)

## Исходный код

### app/about/page.tsx

```tsx
export default function About() {
  return <><h1>О лаборатории</h1><p>12. Статические карточки курсов. Вымышленные данные, локальная проверка Next.js.</p></>;
}
```

### app/catalog/[id]/page.tsx

```tsx
import { notFound } from 'next/navigation';
import courses from '@/data/courses.json';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return courses.map(course => ({ id: course.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = courses.find(item => item.id === id);
  if (!course) notFound();
  return <article><h1 data-course-title={course.id}>{course.title}</h1><p>Мест: {course.seats}; версия: {course.version}</p></article>;
}
```

### app/catalog/page.tsx

```tsx
import Link from 'next/link';
import courses from '@/data/courses.json';

export default function Catalog() {
  return <><h1>Статический каталог</h1><ul>{courses.map(course => <li key={course.id}><Link prefetch={false} href={`/catalog/${course.id}`}>{course.title}</Link></li>)}</ul></>;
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
            <Link prefetch={false} href="/catalog">Статический каталог</Link>
            <Link prefetch={false} href="/about">О лаборатории</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
```

### app/not-found.tsx

```tsx
export default function NotFound() {
  return <h1>Курс не найден</h1>;
}
```

### app/page.tsx

```tsx
import { redirect } from 'next/navigation';
export default function Home() { redirect('/catalog'); }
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
  "name": "techorda-next-12-static-course-generation",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1 --port 5312",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1 --port 5312",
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

### data/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```
