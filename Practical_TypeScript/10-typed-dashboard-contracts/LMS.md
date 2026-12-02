# 10. Контракты типизированного dashboard

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/10-typed-dashboard-contracts) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/1bf1af8d144bcea5ef03b1db4469b128a3ef8b06)

Локальные fixtures читаются как unknown. parseCourses отделяет внешний JSON-контракт от Course[]. Только проверенные строки передаются в Table<Course> и CourseForm. На повреждённом fixture показано контролируемое сообщение с путём; пустой валидный набор даёт empty state. Редактирование создаёт новые записи в локальном словаре edits, исходный JSON не меняется. Переключение fixture сбрасывает выбор и локальные edits. Next.js и сетевого API нет.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:10
```

[Локальное приложение](http://127.0.0.1:5210/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-10-typed-dashboard-contracts
npm run build --workspace=techorda-ts-10-typed-dashboard-contracts
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:10` (порт 4210). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

Проверены все три fixtures, [0].title для повреждённых данных, отсутствие таблицы/формы при ошибке, empty state, открытие формы, сохранение title с trim и seats=0, отказ при плохих значениях, отмена и возврат к исходным данным после переключения fixture. Компилятор запрещает передать unknown в rows таблицы.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 1; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

Собственный HTML/CSS/JS/TS/TSX/MJS: **161 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

## Версии

TypeScript 7.0.2, React / React DOM 19.3.1, @types/react 19.3.3, @types/react-dom 19.3.0, Vite 8.3.6, @vitejs/plugin-react 6.3.0. Node.js 20.20.2, npm 10.9.4. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)

## DTO / validation / model / UI

```mermaid
flowchart TD
  JSON["Локальный JSON: DTO как unknown"] --> Validation["parseCourses"]
  Validation --> Error["ok=false: путь поля и сообщение"]
  Validation --> Model["ok=true: Course[]"]
  Model --> Table["Table<Course>"]
  Model --> Form["CourseForm: строковый draft"]
  Form --> Check["Проверка title и seats"]
  Check --> Edit["EditValues: title string, seats number"]
  Edit --> Model
```

В этом шаге внешний JSON уже использует имена полей Course, но до проверки остаётся unknown. Snake-case DTO из задания 07 — отдельный пример адаптера внешних имён.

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

### Practical_TypeScript/10-typed-dashboard-contracts/package.json

```json
{
  "name": "techorda-ts-10-typed-dashboard-contracts",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5210 --strictPort",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "build": "npm run typecheck && vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4210 --strictPort"
  }
}
```

### Practical_TypeScript/10-typed-dashboard-contracts/tsconfig.json

```json
{
  "extends": "../tsconfig.base.json",
  "include": [
    "src",
    "typechecks"
  ]
}
```

### Practical_TypeScript/10-typed-dashboard-contracts/index.html

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="data:," />
    <title>10. Контракты типизированного dashboard · Практический TypeScript</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Practical_TypeScript/10-typed-dashboard-contracts/src/App.tsx

```tsx
import { useState } from 'react';
import valid from './courses.json';
import invalid from './invalid-courses.json';
import { parseCourses } from './validation';
import { Table, type Column } from './Table';
import { CourseForm } from './CourseForm';
import type { Course } from './model';
const fixtures: Record<string, unknown> = { valid, invalid, empty: [] };
export default function App() {
  const [fixture, setFixture] = useState('valid');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [edits, setEdits] = useState<Record<string, Course>>({});
  const parsed = parseCourses(fixtures[fixture]);
  const rows = parsed.ok ? parsed.data.map((course) => edits[course.id] ?? course) : [];
  const selected = rows.find((course) => course.id === selectedId);
  const columns: Column<Course>[] = [
    { id: 'title', title: 'Название', render: (course) => course.title },
    { id: 'seats', title: 'Места', render: (course) => course.seats },
    { id: 'edit', title: 'Действие', render: (course) => <button type="button" onClick={() => setSelectedId(course.id)}>Редактировать {course.id}</button> },
  ];
  return <main><h1>10. Контракты типизированного dashboard</h1>
    <label>Набор данных<select value={fixture} onChange={(event) => { setFixture(event.currentTarget.value); setSelectedId(null); setEdits({}); }}>
      <option value="valid">Корректные</option><option value="invalid">Повреждённые</option><option value="empty">Пустой массив</option>
    </select></label>
    {parsed.ok ? <Table caption="Проверенные курсы" rows={rows} getRowKey={(course) => course.id} columns={columns} /> : <p role="alert">Ошибка загрузки: {parsed.error.path}: {parsed.error.message}</p>}
    {selected && <CourseForm key={selected.id} course={selected} onSave={(values) => setEdits((current) => ({ ...current, [selected.id]: { ...selected, ...values } }))} />}
  </main>;
}
```

### Practical_TypeScript/10-typed-dashboard-contracts/src/CourseForm.tsx

```tsx
import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { Course } from './model';
export type EditValues = Pick<Course, 'title' | 'seats'>;
type Draft = { title: string; seats: string };
type Errors = Partial<Record<keyof Draft, string>>;
interface Props { course: Course; onSave: (values: EditValues) => void }
export function CourseForm({ course, onSave }: Props) {
  const initial = (): Draft => ({ title: course.title, seats: String(course.seats) });
  const [draft, setDraft] = useState<Draft>(initial);
  const [errors, setErrors] = useState<Errors>({});
  function change(event: ChangeEvent<HTMLInputElement>): void {
    const { name, value } = event.currentTarget;
    if (name === 'title') setDraft((current) => ({ ...current, title: value }));
    if (name === 'seats') setDraft((current) => ({ ...current, seats: value }));
  }
  function submit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const title = draft.title.trim();
    const seatsText = draft.seats.trim();
    const seats = seatsText === '' ? NaN : Number(seatsText);
    const next: Errors = {};
    if (title.length < 1 || title.length > 80) next.title = 'Название должно содержать 1–80 символов после trim.';
    if (seatsText === '' || !Number.isInteger(seats) || seats < 0) next.seats = 'Введите целое число от 0; пустая строка недопустима.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave({ title, seats });
    setDraft({ title, seats: String(seats) });
  }
  function cancel(): void { setDraft(initial()); setErrors({}); }
  return <form onSubmit={submit} noValidate>
    <label>Название<input name="title" value={draft.title} onChange={change} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? 'title-error' : undefined} /></label>
    {errors.title && <p id="title-error" role="alert">{errors.title}</p>}
    <label>Места<input name="seats" type="text" inputMode="decimal" value={draft.seats} onChange={change} aria-invalid={Boolean(errors.seats)} aria-describedby={errors.seats ? 'seats-error' : undefined} /></label>
    {errors.seats && <p id="seats-error" role="alert">{errors.seats}</p>}
    <button type="submit">Сохранить</button>
    <button type="button" onClick={cancel}>Отмена</button>
  </form>;
}
```

### Practical_TypeScript/10-typed-dashboard-contracts/src/Table.tsx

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

### Practical_TypeScript/10-typed-dashboard-contracts/src/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```

### Practical_TypeScript/10-typed-dashboard-contracts/src/invalid-courses.json

```json
[
  {"id":"broken","title":null,"category":"frontend","seats":"many","version":1},
  {"id":12,"title":"Неверный id","category":"quality","seats":-1,"version":0}
]
```

### Practical_TypeScript/10-typed-dashboard-contracts/src/main.tsx

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element is missing');
createRoot(root).render(<StrictMode><App /></StrictMode>);
```

### Practical_TypeScript/10-typed-dashboard-contracts/src/model.ts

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

### Practical_TypeScript/10-typed-dashboard-contracts/src/styles.css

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

### Practical_TypeScript/10-typed-dashboard-contracts/src/validation.ts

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

### Practical_TypeScript/10-typed-dashboard-contracts/typechecks/boundary.tsx

```tsx
import { Table, type Column } from '../src/Table';
import type { Course } from '../src/model';
function check(input: unknown, columns: Column<Course>[]): void {
  // @ts-expect-error Таблица требует проверенные строки Course[].
  <Table<Course> caption="Курсы" rows={input} columns={columns} getRowKey={(course) => course.id} />;
}
void check;
```

### Practical_TypeScript/10-typed-dashboard-contracts/vite.config.mjs

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Practical_TypeScript/10-typed-dashboard-contracts',
  base: './',
});
```
