# 09. Типизированная форма редактирования

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/09-typed-course-edit-form) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/8c1fb926b67d2b28db6fe9c69a4fef32708ef069)

Draft отделён от Course: title/seats хранятся строками; ошибки типизированы по ключам draft. Submit проверяет title.trim() длиной 1–80 и целое seats>=0. Только после проверки onSave получает EditValues с числовыми seats. Неуспех сохраняет введённые строки. Отмена возвращает значения текущей сохранённой записи и очищает ошибки; сетевой отправки нет.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:09
```

[Локальное приложение](http://127.0.0.1:5209/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-09-typed-course-edit-form
npm run build --workspace=techorda-ts-09-typed-course-edit-form
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:09` (порт 4209). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

Проверены пустые/отрицательные/дробные места, пустой title и 81 символ. Draft и исходная запись сохраняются при отказе. 0 сохранён числом; пробелы вокруг title удалены. 80 символов допустимы. Отмена после успешного сохранения возвращает последнюю сохранённую запись; длинное название переносится на 320 px.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 1; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

Собственный HTML/CSS/JS/TS/TSX/MJS: **117 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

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

### Practical_TypeScript/09-typed-course-edit-form/package.json

```json
{
  "name": "techorda-ts-09-typed-course-edit-form",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5209 --strictPort",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "build": "npm run typecheck && vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4209 --strictPort"
  }
}
```

### Practical_TypeScript/09-typed-course-edit-form/tsconfig.json

```json
{
  "extends": "../tsconfig.base.json",
  "include": [
    "src",
    "typechecks"
  ]
}
```

### Practical_TypeScript/09-typed-course-edit-form/index.html

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="data:," />
    <title>09. Типизированная форма редактирования · Практический TypeScript</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Practical_TypeScript/09-typed-course-edit-form/src/App.tsx

```tsx
import { useState } from 'react';
import { CourseForm } from './CourseForm';
import { firstCourse } from './data';
import type { Course } from './model';
export default function App() {
  const [course, setCourse] = useState<Course>(firstCourse);
  return <main>
    <h1>09. Типизированная форма редактирования</h1>
    <section aria-label="Сохранённая запись"><h2>Сохранённая запись</h2><p>{course.title}; мест: <output>{course.seats}</output></p><pre>{JSON.stringify(course, null, 2)}</pre></section>
    <CourseForm course={course} onSave={(values) => setCourse((current) => ({ ...current, ...values }))} />
  </main>;
}
```

### Practical_TypeScript/09-typed-course-edit-form/src/CourseForm.tsx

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

### Practical_TypeScript/09-typed-course-edit-form/src/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```

### Practical_TypeScript/09-typed-course-edit-form/src/data.ts

```ts
import data from './courses.json';
import { isCategory, type Course } from './model';
export const courses: Course[] = data.map((row) => {
  if (!isCategory(row.category)) throw new Error('Неизвестная категория');
  return { ...row, category: row.category };
});
export function firstCourse(): Course {
  const course = courses[0];
  if (course === undefined) throw new Error('Каталог пуст');
  return course;
}
```

### Practical_TypeScript/09-typed-course-edit-form/src/main.tsx

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element is missing');
createRoot(root).render(<StrictMode><App /></StrictMode>);
```

### Practical_TypeScript/09-typed-course-edit-form/src/model.ts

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

### Practical_TypeScript/09-typed-course-edit-form/src/styles.css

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

### Practical_TypeScript/09-typed-course-edit-form/typechecks/form.ts

```ts
import type { EditValues } from '../src/CourseForm';
const valid: EditValues = { title: 'Новый курс', seats: 0 };
void valid;
// @ts-expect-error Модель хранит число, а не строку из input.
const invalid: EditValues = { title: 'Новый курс', seats: '0' };
void invalid;
```

### Practical_TypeScript/09-typed-course-edit-form/vite.config.mjs

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Practical_TypeScript/09-typed-course-edit-form',
  base: './',
});
```
