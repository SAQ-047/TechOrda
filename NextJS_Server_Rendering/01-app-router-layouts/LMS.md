# 01. Маршруты и общий layout

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/01-app-router-layouts) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/02d381f13b0e8d6ff240d0b200bef9df198eb8c2)

App Router задаёт /catalog и /about папками app. Один header с Link-навигацией находится в корневом layout. Вложенный app/catalog/layout.tsx добавляет заголовок каталога только внутри /catalog; страницы не копируют header. Данные импортируются из локального courses.json. Корневой URL перенаправляет в /catalog.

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

Адрес: `http://127.0.0.1:5301/catalog`; дополнительный маршрут — `/about`. Dev-режим: `npm run dev` из этой папки либо `npm run dev:01` из `NextJS_Server_Rendering`. Проверка типов: `npm run typecheck` выполняет `next typegen && tsc --noEmit`. Static export не используется.

## Самопроверка

11 декабря 2026 года: `next typegen && tsc --noEmit`, `next build` и проверка через `next start` — **PASS**. Проверены ширина 320 px и отсутствие hydration mismatch.

Прямой вход в /catalog и /about, переходы Link в обе стороны, один header, сохранение DOM-экземпляра header при клиентском переходе; заголовок каталога отсутствует на /about.

[Production build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Результаты проверок](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **61 непустых строк**. Не учитываются пустые строки, отдельные комментарии, JSON fixtures, готовый стенд, зависимости и build. Публичный серверный деплой по условию необязателен; для этих отдельных решений до 250 строк приложены исходники и команды запуска.

## Версии

Next.js 16.5.1, React / React DOM 19.3.1, TypeScript 7.0.2, @types/node 24.19.5, @types/react 19.3.3, @types/react-dom 19.3.0. Для стенда — ws 8.18.3, как в условии. Cache Components явно выключены (`cacheComponents: false`); эти шаги импортируют локальный JSON. Проверки TypeScript 7 выполняются поддерживаемым в этой версии Next.js CLI checker. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)

## Исходный код

### app/about/page.tsx

```tsx
export default function About() {
  return <><h1>О проекте</h1><p>Учебный каталог вымышленных курсов TechOrda.</p></>;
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
import courses from '@/data/courses.json';
export default function Catalog() {
  return (
    <ul>
      {courses.map(course => <li key={course.id}>{course.title} — мест: {course.seats}</li>)}
    </ul>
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
  "name": "techorda-next-01-app-router-layouts",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1 --port 5301",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1 --port 5301",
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
