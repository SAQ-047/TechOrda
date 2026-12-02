# 06. Utility types и разрешённое изменение

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/06-utility-types-course-edit) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/7df3c409f798553df7fe3c9fd22f675747c676f8)

CoursePreview = Pick<Course, id/title/seats>, CourseEdit = Partial<Pick<Course, title/seats>>. applyEdit принимает Readonly<Course>, возвращает новый объект и явно выбирает только title/seats. ?? сохраняет допустимый 0. Дополнительное ограничение generic-параметра запрещает лишние поля даже у заранее созданной переменной. Readonly не служит оправданием мутации входа.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:06
```

[Локальное приложение](http://127.0.0.1:5206/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-06-utility-types-course-edit
npm run build --workspace=techorda-ts-06-utility-types-course-edit
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:06` (порт 4206). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

Замороженный исходный объект не меняется; seats: 0 сохраняется. Пустой edit также возвращает новый объект. id/version сохраняются даже при runtime-вызове из JavaScript с лишними полями. Компилятор отклоняет id, version, лишнее поле у переменной и запись в Readonly.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 4; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

Собственный HTML/CSS/JS/TS/TSX/MJS: **92 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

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

### Practical_TypeScript/06-utility-types-course-edit/package.json

```json
{
  "name": "techorda-ts-06-utility-types-course-edit",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5206 --strictPort",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "build": "npm run typecheck && vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4206 --strictPort"
  }
}
```

### Practical_TypeScript/06-utility-types-course-edit/tsconfig.json

```json
{
  "extends": "../tsconfig.base.json",
  "include": [
    "src",
    "typechecks"
  ]
}
```

### Practical_TypeScript/06-utility-types-course-edit/index.html

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="data:," />
    <title>06. Utility types и разрешённое изменение · Практический TypeScript</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Practical_TypeScript/06-utility-types-course-edit/src/App.tsx

```tsx
import { firstCourse } from './data';
import { applyEdit, type CoursePreview } from './applyEdit';
export default function App() {
  const original = firstCourse();
  const updated = applyEdit(original, { title: 'Новая программа', seats: 0 });
  const preview: CoursePreview = { id: updated.id, title: updated.title, seats: updated.seats };
  return <main><h1>06. Utility types и разрешённое изменение</h1>
    <h2>Исходная запись</h2><pre aria-label="Исходный курс">{JSON.stringify(original, null, 2)}</pre>
    <h2>Новая запись</h2><pre aria-label="Обновлённый курс">{JSON.stringify(updated, null, 2)}</pre>
    <h2>Preview</h2><pre>{JSON.stringify(preview, null, 2)}</pre>
  </main>;
}
```

### Practical_TypeScript/06-utility-types-course-edit/src/applyEdit.ts

```ts
import type { Course } from './model';
export type CoursePreview = Pick<Course, 'id' | 'title' | 'seats'>;
export type CourseEdit = Partial<Pick<Course, 'title' | 'seats'>>;
export function applyEdit<E extends CourseEdit>(course: Readonly<Course>, edit: E & Record<Exclude<keyof E, keyof CourseEdit>, never>): Course {
  return { ...course, title: edit.title ?? course.title, seats: edit.seats ?? course.seats };
}
```

### Practical_TypeScript/06-utility-types-course-edit/src/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```

### Practical_TypeScript/06-utility-types-course-edit/src/data.ts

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

### Practical_TypeScript/06-utility-types-course-edit/src/main.tsx

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element is missing');
createRoot(root).render(<StrictMode><App /></StrictMode>);
```

### Practical_TypeScript/06-utility-types-course-edit/src/model.ts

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

### Practical_TypeScript/06-utility-types-course-edit/src/styles.css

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

### Practical_TypeScript/06-utility-types-course-edit/typechecks/edit.ts

```ts
import { applyEdit, type CourseEdit } from '../src/applyEdit';
import { firstCourse } from '../src/data';
import type { Course } from '../src/model';
const source: Readonly<Course> = firstCourse();
applyEdit(source, {});
applyEdit(source, { seats: 0 });
// @ts-expect-error id не входит в разрешённое изменение.
const badId: CourseEdit = { id: 'other' };
// @ts-expect-error version не входит в разрешённое изменение.
applyEdit(source, { version: 2 });
const wider = { title: 'Название', id: 'other' };
// @ts-expect-error Запрещены лишние поля и у переменной.
applyEdit(source, wider);
// @ts-expect-error Readonly не позволяет мутировать исходный объект.
source.seats = 0;
void badId;
```

### Practical_TypeScript/06-utility-types-course-edit/vite.config.mjs

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Practical_TypeScript/06-utility-types-course-edit',
  base: './',
});
```
