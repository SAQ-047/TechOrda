# 01. Props и состояние карточки

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/01-props-state-contract) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/d06f7e3bfacb9f827ebab4e61f732c6076171036)

Course задаёт id/title строками, category — объединением трёх литералов, seats/version — числами. CourseCardProps явно описывает курс, selectedId: string | null и onSelect(id: string): void. useState<string | null> позволяет сбросить выбор в null; это состояние явно показано в UI. Локальный JSON не приводится к Course[]: его статически известные поля копируются после проверки category. Ограничения целочисленности проверяются на runtime-границе в задании 08.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:01
```

[Локальное приложение](http://127.0.0.1:5201/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-01-props-state-contract
npm run build --workspace=techorda-ts-01-props-state-contract
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:01` (порт 4201). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

Четыре карточки; выбор TypeScript с нулём мест через Space; ровно одна отметка выбора; сброс показывает «Курс не выбран». В typechecks есть корректный вызов и две реальные ошибки: числовой selectedId и callback с числовым параметром.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 2; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

Собственный HTML/CSS/JS/TS/TSX/MJS: **94 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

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

### Practical_TypeScript/01-props-state-contract/package.json

```json
{
  "name": "techorda-ts-01-props-state-contract",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5201 --strictPort",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "build": "npm run typecheck && vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4201 --strictPort"
  }
}
```

### Practical_TypeScript/01-props-state-contract/tsconfig.json

```json
{
  "extends": "../tsconfig.base.json",
  "include": [
    "src",
    "typechecks"
  ]
}
```

### Practical_TypeScript/01-props-state-contract/index.html

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="data:," />
    <title>01. Props и состояние карточки · Практический TypeScript</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Practical_TypeScript/01-props-state-contract/src/App.tsx

```tsx
import { useState } from 'react';
import { CourseCard } from './CourseCard';
import { courses } from './data';
export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return <main>
    <h1>01. Props и состояние карточки</h1>
    <p role="status">{selectedId === null ? 'Курс не выбран.' : `Выбран id: ${selectedId}`}</p>
    {courses.map((course) => <CourseCard key={course.id} course={course} selectedId={selectedId} onSelect={setSelectedId} />)}
    <button type="button" onClick={() => setSelectedId(null)}>Сбросить выбор</button>
  </main>;
}
```

### Practical_TypeScript/01-props-state-contract/src/CourseCard.tsx

```tsx
import type { Course } from './model';
export interface CourseCardProps {
  course: Course;
  selectedId: string | null;
  onSelect: (id: string) => void;
}
export function CourseCard({ course, selectedId, onSelect }: CourseCardProps) {
  return <article>
    <h2>{course.title}</h2>
    <p>{course.category}; мест: {course.seats}; версия: {course.version}.</p>
    <button type="button" aria-pressed={selectedId === course.id} onClick={() => onSelect(course.id)}>Выбрать</button>
  </article>;
}
```

### Practical_TypeScript/01-props-state-contract/src/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```

### Practical_TypeScript/01-props-state-contract/src/data.ts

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

### Practical_TypeScript/01-props-state-contract/src/main.tsx

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element is missing');
createRoot(root).render(<StrictMode><App /></StrictMode>);
```

### Practical_TypeScript/01-props-state-contract/src/model.ts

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

### Practical_TypeScript/01-props-state-contract/src/styles.css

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

### Practical_TypeScript/01-props-state-contract/typechecks/props.tsx

```tsx
import { CourseCard } from '../src/CourseCard';
import { firstCourse } from '../src/data';
const course = firstCourse();
const onSelect = (id: string): void => { void id; };
<CourseCard course={course} selectedId={null} onSelect={onSelect} />;
// @ts-expect-error selectedId допускает строку или null, но не число.
<CourseCard course={course} selectedId={42} onSelect={onSelect} />;
// @ts-expect-error callback получает строковый id.
<CourseCard course={course} selectedId={null} onSelect={(id: number) => { void id; }} />;
```

### Practical_TypeScript/01-props-state-contract/vite.config.mjs

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Practical_TypeScript/01-props-state-contract',
  base: './',
});
```
