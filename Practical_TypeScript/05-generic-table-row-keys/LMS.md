# 05. Generic-таблица с ключом строки

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/05-generic-table-row-keys) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/ff7fc04a4f3ad66a4c3528ac64cb84b6547a3ea8)

Table<T> получает rows, getRowKey и Column<T> с render(row): ReactNode. Внутри нет обращения к row.id или полям Course: ключ вычисляет вызывающий код. Обе модели используют getRowKey(row) => row.id. Колонки имеют собственные стабильные id. Пустой набор отображает строку «Нет записей».

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:05
```

[Локальное приложение](http://127.0.0.1:5205/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-05-generic-table-row-keys
npm run build --workspace=techorda-ts-05-generic-table-row-keys
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:05` (порт 4205). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

Выведены Course и Application, показан пустой набор. Перестановка меняет порядок строк; DOM-узлы строк курсов остаются теми же для каждого id. Повторная перестановка возвращает исходный порядок. В render запрещены поля другой модели.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 2; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

Собственный HTML/CSS/JS/TS/TSX/MJS: **110 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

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

### Practical_TypeScript/05-generic-table-row-keys/package.json

```json
{
  "name": "techorda-ts-05-generic-table-row-keys",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5205 --strictPort",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "build": "npm run typecheck && vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4205 --strictPort"
  }
}
```

### Practical_TypeScript/05-generic-table-row-keys/tsconfig.json

```json
{
  "extends": "../tsconfig.base.json",
  "include": [
    "src",
    "typechecks"
  ]
}
```

### Practical_TypeScript/05-generic-table-row-keys/index.html

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="data:," />
    <title>05. Generic-таблица с ключом строки · Практический TypeScript</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Practical_TypeScript/05-generic-table-row-keys/src/App.tsx

```tsx
import { useState } from 'react';
import { Table, type Column } from './Table';
import type { Course } from './model';
import { courses } from './data';
import { applications, type Application } from './applications';
const courseColumns: Column<Course>[] = [
  { id: 'id', title: 'ID', render: (row) => row.id },
  { id: 'title', title: 'Название', render: (row) => row.title },
  { id: 'seats', title: 'Места', render: (row) => row.seats },
];
const applicationColumns: Column<Application>[] = [
  { id: 'id', title: 'ID', render: (row) => row.id },
  { id: 'status', title: 'Статус', render: (row) => row.status },
];
export default function App() {
  const [reversed, setReversed] = useState(false);
  return <main><h1>05. Generic-таблица с ключом строки</h1>
    <button type="button" onClick={() => setReversed((value) => !value)}>Переставить строки</button>
    <Table caption="Курсы" rows={reversed ? [...courses].reverse() : courses} getRowKey={(row) => row.id} columns={courseColumns} />
    <Table caption="Заявки" rows={reversed ? [...applications].reverse() : applications} getRowKey={(row) => row.id} columns={applicationColumns} />
    <Table<Course> caption="Пустой набор" rows={[]} getRowKey={(row) => row.id} columns={courseColumns} />
  </main>;
}
```

### Practical_TypeScript/05-generic-table-row-keys/src/Table.tsx

```tsx
import type { Key, ReactNode } from 'react';
export interface Column<T> { id: string; title: string; render: (row: T) => ReactNode }
interface Props<T> {
  rows: readonly T[];
  getRowKey: (row: T) => Key;
  columns: readonly Column<T>[];
  caption: string;
}
export function Table<T>({ rows, getRowKey, columns, caption }: Props<T>) {
  return <table><caption>{caption}</caption>
    <thead><tr>{columns.map((column) => <th key={column.id} scope="col">{column.title}</th>)}</tr></thead>
    <tbody>{rows.length === 0 ? <tr><td colSpan={columns.length}>Нет записей</td></tr> : rows.map((row) =>
      <tr key={getRowKey(row)}>{columns.map((column) => <td key={column.id}>{column.render(row)}</td>)}</tr>
    )}</tbody>
  </table>;
}
```

### Practical_TypeScript/05-generic-table-row-keys/src/applications.ts

```ts
export interface Application { id: string; status: 'new' | 'approved' }
export const applications: Application[] = [
  { id: 'a1', status: 'new' },
  { id: 'a2', status: 'approved' },
  { id: 'a3', status: 'new' },
];
```

### Practical_TypeScript/05-generic-table-row-keys/src/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```

### Practical_TypeScript/05-generic-table-row-keys/src/data.ts

```ts
import data from './courses.json';
import { isCategory, type Course } from './model';
export const courses: Course[] = data.map((row) => {
  if (!isCategory(row.category)) throw new Error('Неизвестная категория');
  return { ...row, category: row.category };
});
```

### Practical_TypeScript/05-generic-table-row-keys/src/main.tsx

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element is missing');
createRoot(root).render(<StrictMode><App /></StrictMode>);
```

### Practical_TypeScript/05-generic-table-row-keys/src/model.ts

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

### Practical_TypeScript/05-generic-table-row-keys/src/styles.css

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

### Practical_TypeScript/05-generic-table-row-keys/typechecks/table.ts

```ts
import type { Column } from '../src/Table';
import type { Course } from '../src/model';
import type { Application } from '../src/applications';
const valid: Column<Course> = { id: 'title', title: 'Название', render: (row) => row.title };
void valid;
// @ts-expect-error В render строки Course нет status.
const invalidCourse: Column<Course> = { id: 'status', title: 'Статус', render: (row) => row.status };
// @ts-expect-error В render строки заявки нет title.
const invalidApplication: Column<Application> = { id: 'title', title: 'Название', render: (row) => row.title };
void invalidCourse; void invalidApplication;
```

### Practical_TypeScript/05-generic-table-row-keys/vite.config.mjs

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Practical_TypeScript/05-generic-table-row-keys',
  base: './',
});
```
