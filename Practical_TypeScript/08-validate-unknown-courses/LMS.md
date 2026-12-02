# 08. Runtime-проверка внешних данных

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/08-validate-unknown-courses) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/79610ff75884bb13ab137adcba25d0412cdecf36)

parseCourses принимает unknown и возвращает discriminated union: ok/data либо ok/error. Проверяются массив, объект каждой строки, непустые после trim id/title, известная category, целые seats>=0 и version>=1. На первой ошибке возвращаются путь и описание; частично проверенный массив наружу не выдаётся. Course[] создаётся из проверенных полей, приведений типа нет.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:08
```

[Локальное приложение](http://127.0.0.1:5208/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-08-validate-unknown-courses
npm run build --workspace=techorda-ts-08-validate-unknown-courses
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:08` (порт 4208). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

courses.json принят, invalid-courses.json даёт [0].title. Проверены 13 отдельных невалидных входов, включая [1].id после корректной первой строки, числа-строки, отрицательные/дробные числа и пустые строки. Пустой массив принят. В UI повреждённые данные не выводятся как список.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 1; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

Собственный HTML/CSS/JS/TS/TSX/MJS: **95 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

## Версии

TypeScript 7.0.2, React / React DOM 19.3.1, @types/react 19.3.3, @types/react-dom 19.3.0, Vite 8.3.6, @vitejs/plugin-react 6.3.0. Node.js 20.20.2, npm 10.9.4. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)

## Исходный код

Сохраните файлы по указанным путям в полном репозитории. Общие package.json и package-lock.json находятся в TechOrda, настройки компилятора — в Practical_TypeScript/tsconfig.base.json. Каждый шаг запускается отдельно.

### Practical_TypeScript/tsconfig.base.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "types": [
      "vite/client"
    ]
  }
}
```

### Practical_TypeScript/08-validate-unknown-courses/package.json

```json
{
  "name": "techorda-ts-08-validate-unknown-courses",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5208 --strictPort",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "build": "npm run typecheck && vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4208 --strictPort"
  }
}
```

### Practical_TypeScript/08-validate-unknown-courses/tsconfig.json

```json
{
  "extends": "../tsconfig.base.json",
  "include": [
    "src",
    "typechecks"
  ]
}
```

### Practical_TypeScript/08-validate-unknown-courses/index.html

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="data:," />
    <title>08. Runtime-проверка внешних данных · Практический TypeScript</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Practical_TypeScript/08-validate-unknown-courses/src/App.tsx

```tsx
import { useState } from 'react';
import valid from './courses.json';
import invalid from './invalid-courses.json';
import { parseCourses } from './validation';
const fixtures: Record<string, unknown> = { valid, invalid, empty: [] };
export default function App() {
  const [fixture, setFixture] = useState('valid');
  const result = parseCourses(fixtures[fixture]);
  return <main><h1>08. Runtime-проверка внешних данных</h1>
    <label>Набор данных<select value={fixture} onChange={(event) => setFixture(event.currentTarget.value)}>
      <option value="valid">Корректные</option><option value="invalid">Повреждённые</option><option value="empty">Пустой массив</option>
    </select></label>
    {result.ok ? <><p>Проверено курсов: {result.data.length}.</p><ul>{result.data.map((course) => <li key={course.id}>{course.title}; мест: {course.seats}</li>)}</ul></> :
      <p role="alert">{result.error.path}: {result.error.message}</p>}
  </main>;
}
```

### Practical_TypeScript/08-validate-unknown-courses/src/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```

### Practical_TypeScript/08-validate-unknown-courses/src/invalid-courses.json

```json
[
  {"id":"broken","title":null,"category":"frontend","seats":"many","version":1},
  {"id":12,"title":"Неверный id","category":"quality","seats":-1,"version":0}
]
```

### Practical_TypeScript/08-validate-unknown-courses/src/main.tsx

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element is missing');
createRoot(root).render(<StrictMode><App /></StrictMode>);
```

### Practical_TypeScript/08-validate-unknown-courses/src/model.ts

```ts
export type Category = 'frontend' | 'fullstack' | 'quality';
export interface Course {
  id: string;
  title: string;
  category: Category;
  seats: number;
  version: number;
}
export function isCategory(value: unknown): value is Category {
  return value === 'frontend' || value === 'fullstack' || value === 'quality';
}
```

### Practical_TypeScript/08-validate-unknown-courses/src/styles.css

```css
:root { font-family: system-ui, sans-serif; color: #202124; background: #f6f7f8; line-height: 1.6; }
* { box-sizing: border-box; }
body { margin: 0; }
main { max-width: 850px; margin: 32px auto; padding: 0 20px; }
h1 { font-size: 1.7rem; } h2 { font-size: 1.2rem; }
section, article, form { overflow-wrap: anywhere; min-width: 0; margin: 16px 0; padding: 16px; border: 1px solid #68707a; border-radius: 5px; }
label { display: block; margin: 12px 0; }
input, select, button { max-width: 100%; font: inherit; padding: 8px; }
button { margin: 4px; cursor: pointer; }
:focus-visible { outline: 3px solid #185abc; outline-offset: 2px; }
[role="alert"] { color: #a11717; } [aria-pressed="true"] { background: #d7e8fd; }
pre { white-space: pre-wrap; overflow-wrap: anywhere; }
table { border-collapse: collapse; width: 100%; } th, td { padding: 8px; border: 1px solid #68707a; text-align: left; overflow-wrap: anywhere; }
```

### Practical_TypeScript/08-validate-unknown-courses/src/validation.ts

```ts
import { isCategory, type Course } from './model';
export type ValidationResult = { ok: true; data: Course[] } | { ok: false; error: { path: string; message: string } };
function fail(path: string, message: string): ValidationResult { return { ok: false, error: { path, message } }; }
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
export function parseCourses(input: unknown): ValidationResult {
  if (!Array.isArray(input)) return fail('$', 'Ожидается массив курсов.');
  const rows: readonly unknown[] = input;
  const data: Course[] = [];
  for (const [index, row] of rows.entries()) {
    const path = `[${index}]`;
    if (!isRecord(row)) return fail(path, 'Ожидается объект курса.');
    if (typeof row.id !== 'string' || row.id.trim() === '') return fail(`${path}.id`, 'Ожидается непустая строка.');
    if (typeof row.title !== 'string' || row.title.trim() === '') return fail(`${path}.title`, 'Ожидается непустая строка.');
    if (!isCategory(row.category)) return fail(`${path}.category`, 'Допустимы frontend, fullstack и quality.');
    if (typeof row.seats !== 'number' || !Number.isInteger(row.seats) || row.seats < 0) return fail(`${path}.seats`, 'Ожидается целое число от 0.');
    if (typeof row.version !== 'number' || !Number.isInteger(row.version) || row.version < 1) return fail(`${path}.version`, 'Ожидается целое число от 1.');
    data.push({ id: row.id, title: row.title, category: row.category, seats: row.seats, version: row.version });
  }
  return { ok: true, data };
}
```

### Practical_TypeScript/08-validate-unknown-courses/typechecks/unknown.ts

```ts
import type { Course } from '../src/model';
function check(input: unknown): void {
  // @ts-expect-error unknown нельзя назначить Course[] без проверки.
  const courses: Course[] = input;
  void courses;
}
void check;
```

### Practical_TypeScript/08-validate-unknown-courses/vite.config.mjs

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Practical_TypeScript/08-validate-unknown-courses',
  base: './',
});
```
