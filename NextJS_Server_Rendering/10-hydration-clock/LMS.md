# 10. Согласованный server/client render часов

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/10-hydration-clock) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/30a80dc36709510e4ebc4856ca3c2e6a8c1d1daf)

Исходный hydration-clock сохранён отдельным компонентом examples/broken-clock.tsx и доступен на явно диагностическом /broken-clock. Он намеренно даёт разные server/client label и время во время render. Исправленный /clock начинает с одинакового null-состояния и нейтрального текста «Время появится после загрузки JavaScript.». useEffect после mount читает локальное время браузера и запускает интервал с очисткой. До загрузки JavaScript показан корректный placeholder, а не неточное текущее время. suppressHydrationWarning и отключение SSR не используются. Требование нулевых hydration warning проверяется на исправленном маршруте; отдельный исходный пример воспроизводит дефект.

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

Базовый адрес: `http://127.0.0.1:5310`. Маршруты: `/clock`, `/broken-clock`. Dev: `npm run dev` из этой папки либо `npm run dev:10` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Воспроизведение

`/broken-clock` — исходный дефект с ожидаемой диагностикой React #418. `/clock` — исправленное решение. При прямом открытии исправленных часов проверены: обычная загрузка, блокировка JavaScript на 2000 мс и полностью отключённый JavaScript. В двух последних случаях сначала доступен нейтральный placeholder; после mount появляется браузерное время. У исправленного маршрута hydration warning нет.

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Преднамеренно ошибочный /broken-clock проверяется отдельно. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **68 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [Hydration mismatch](https://nextjs.org/docs/messages/react-hydration-error)

## Исходный код

### app/about/page.tsx

```tsx
export default function About() {
  return <><h1>О лаборатории</h1><p>10. Согласованный server/client render часов. Вымышленные данные, локальная проверка Next.js.</p></>;
}
```

### app/broken-clock/page.tsx

```tsx
import { Clock } from '@/examples/broken-clock';

export default function BrokenExample() {
  return <><h1>Диагностический пример с ошибкой</h1><p>Этот отдельный маршрут намеренно воспроизводит исходный hydration-clock.</p><Clock /></>;
}
```

### app/clock/page.tsx

```tsx
import Clock from '@/components/clock';

export default function Page() {
  return <><h1>Часы без hydration mismatch</h1><Clock /></>;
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
            <Link prefetch={false} href="/clock">Исправленные часы</Link>
            <Link prefetch={false} href="/broken-clock">Диагностический дефект</Link>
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
export default function Home() { redirect('/clock'); }
```

### components/clock.tsx

```tsx
'use client';
import { useEffect, useState } from 'react';

export default function Clock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString('ru-RU'));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return <p>{time === null ? 'Время появится после загрузки JavaScript.' : <>Время в браузере: <time>{time}</time></>}</p>;
}
```

### examples/broken-clock.tsx

```tsx
'use client';
export function Clock() {
  const label = typeof window === 'undefined' ? 'Сервер' : 'Браузер';
  return <p>{label}: {new Date().toLocaleTimeString()}</p>;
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
  "name": "techorda-next-10-hydration-clock",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1 --port 5310",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1 --port 5310",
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
