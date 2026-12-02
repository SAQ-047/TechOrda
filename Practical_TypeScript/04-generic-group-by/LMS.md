# 04. Generic-функция группировки

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/04-generic-group-by) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/feff9b1316c2739a5f8d8781c1fb9b4e564456ec)

groupBy<T> принимает readonly T[] и функцию строкового ключа, возвращая Record<string, T[]>. Каждая группа — новый массив; элементы остаются ссылками на исходные объекты, но функция их не изменяет. Object.hasOwn и defineProperty позволяют группировать также по __proto__, constructor и toString без использования унаследованных свойств. Пустой вход даёт обычный пустой объект.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:04
```

[Локальное приложение](http://127.0.0.1:5204/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-04-generic-group-by
npm run build --workspace=techorda-ts-04-generic-group-by
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:04` (порт 4204). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

Для courses получены две записи frontend, по одной fullstack/quality; для заявок — две new и одна approved. Проверены пустой вход, замороженные массивы/объекты, сохранение входа и специальные строковые ключи. Compile-time примеры сохраняют Course/Application и отклоняют числовой ключ.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 2; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

Собственный HTML/CSS/JS/TS/TSX/MJS: **93 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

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

### Practical_TypeScript/04-generic-group-by/package.json

```json
{
  "name": "techorda-ts-04-generic-group-by",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5204 --strictPort",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "build": "npm run typecheck && vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4204 --strictPort"
  }
}
```

### Practical_TypeScript/04-generic-group-by/tsconfig.json

```json
{
  "extends": "../tsconfig.base.json",
  "include": [
    "src",
    "typechecks"
  ]
}
```

### Practical_TypeScript/04-generic-group-by/index.html

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="data:," />
    <title>04. Generic-функция группировки · Практический TypeScript</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Practical_TypeScript/04-generic-group-by/src/App.tsx

```tsx
import { courses } from './data';
import { applications } from './applications';
import { groupBy } from './groupBy';
export default function App() {
  return <main><h1>04. Generic-функция группировки</h1>
    <h2>Курсы по category</h2><pre aria-label="Группы курсов">{JSON.stringify(groupBy(courses, (course) => course.category), null, 2)}</pre>
    <h2>Заявки по status</h2><pre aria-label="Группы заявок">{JSON.stringify(groupBy(applications, (application) => application.status), null, 2)}</pre>
    <h2>Пустой массив</h2><pre aria-label="Пустые группы">{JSON.stringify(groupBy([], () => 'empty'))}</pre>
  </main>;
}
```

### Practical_TypeScript/04-generic-group-by/src/applications.ts

```ts
export interface Application { id: string; status: 'new' | 'approved' }
export const applications: Application[] = [
  { id: 'a1', status: 'new' },
  { id: 'a2', status: 'approved' },
  { id: 'a3', status: 'new' },
];
```

### Practical_TypeScript/04-generic-group-by/src/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```

### Practical_TypeScript/04-generic-group-by/src/data.ts

```ts
import data from './courses.json';
import { isCategory, type Course } from './model';
export const courses: Course[] = data.map((row) => {
  if (!isCategory(row.category)) throw new Error('Неизвестная категория');
  return { ...row, category: row.category };
});
```

### Practical_TypeScript/04-generic-group-by/src/groupBy.ts

```ts
export function groupBy<T>(items: readonly T[], getKey: (item: T) => string): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const key = getKey(item);
    const group = Object.hasOwn(groups, key) ? groups[key] : undefined;
    if (group === undefined) Object.defineProperty(groups, key, { value: [item], enumerable: true, writable: true, configurable: true });
    else group.push(item);
  }
  return groups;
}
```

### Practical_TypeScript/04-generic-group-by/src/main.tsx

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element is missing');
createRoot(root).render(<StrictMode><App /></StrictMode>);
```

### Practical_TypeScript/04-generic-group-by/src/model.ts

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

### Practical_TypeScript/04-generic-group-by/src/styles.css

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

### Practical_TypeScript/04-generic-group-by/typechecks/groupBy.ts

```ts
import { groupBy } from '../src/groupBy';
import { courses } from '../src/data';
import { applications } from '../src/applications';
const courseGroups = groupBy(courses, (course) => course.category);
const applicationGroups = groupBy(applications, (application) => application.status);
const title: string | undefined = courseGroups.frontend?.[0]?.title;
const status: string | undefined = applicationGroups.new?.[0]?.status;
void title; void status;
// @ts-expect-error Элемент группы курсов не является заявкой.
courseGroups.frontend?.[0]?.status;
// @ts-expect-error Ключ группировки должен быть строкой.
groupBy(courses, (course) => course.seats);
```

### Practical_TypeScript/04-generic-group-by/vite.config.mjs

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Practical_TypeScript/04-generic-group-by',
  base: './',
});
```
