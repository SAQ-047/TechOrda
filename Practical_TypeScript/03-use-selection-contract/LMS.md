# 03. Тип результата custom hook

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/03-use-selection-contract) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/d2c684b9aa54024af8afdf10a7114f9285eaf4a7)

Публичный Selection описывает selectedId: string | null, select(id: string) и reset(): void. useSelection вызывается один раз на верхнем уровне App. Его результат передан двум разным представлениям — карточкам и select; так они используют одно состояние без копирования логики. Вызов двух независимых экземпляров hook дал бы два отдельных состояния.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:03
```

[Локальное приложение](http://127.0.0.1:5203/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-03-use-selection-contract
npm run build --workspace=techorda-ts-03-use-selection-contract
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:03` (порт 4203). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

Выбор карточки меняет select; выбор через select меняет отметку карточки. Reset очищает select и явно показывает состояние null. В typechecks проверен запрет selection.select(123); hook вне компонентов не вызывается.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 1; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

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

### Practical_TypeScript/03-use-selection-contract/package.json

```json
{
  "name": "techorda-ts-03-use-selection-contract",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5203 --strictPort",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "build": "npm run typecheck && vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4203 --strictPort"
  }
}
```

### Practical_TypeScript/03-use-selection-contract/tsconfig.json

```json
{
  "extends": "../tsconfig.base.json",
  "include": [
    "src",
    "typechecks"
  ]
}
```

### Practical_TypeScript/03-use-selection-contract/index.html

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="data:," />
    <title>03. Тип результата custom hook · Практический TypeScript</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Practical_TypeScript/03-use-selection-contract/src/App.tsx

```tsx
import { courses } from './data';
import { useSelection, type Selection } from './useSelection';
function Cards({ selection }: { selection: Selection }) {
  return <section aria-label="Карточки"><h2>Карточки</h2>{courses.map((course) => <button key={course.id} type="button" aria-pressed={selection.selectedId === course.id} onClick={() => selection.select(course.id)}>{course.title}</button>)}</section>;
}
function Dropdown({ selection }: { selection: Selection }) {
  return <section><label>Тот же выбор в select<select value={selection.selectedId ?? ''} onChange={(event) => event.currentTarget.value === '' ? selection.reset() : selection.select(event.currentTarget.value)}>
    <option value="">Курс не выбран</option>{courses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}
  </select></label></section>;
}
export default function App() {
  const selection = useSelection();
  return <main><h1>03. Тип результата custom hook</h1>
    <Cards selection={selection} /><Dropdown selection={selection} />
    <p role="status">{selection.selectedId === null ? 'Курс не выбран.' : `Выбран id: ${selection.selectedId}`}</p>
    <button type="button" onClick={selection.reset}>Сбросить выбор</button>
  </main>;
}
```

### Practical_TypeScript/03-use-selection-contract/src/courses.json

```json
[
  {"id":"react","title":"React-интерфейсы","category":"frontend","seats":12,"version":1},
  {"id":"typescript","title":"Типизация данных","category":"frontend","seats":0,"version":1},
  {"id":"next","title":"Серверный rendering","category":"fullstack","seats":8,"version":1},
  {"id":"testing","title":"Проверка поведения UI","category":"quality","seats":5,"version":1}
]
```

### Practical_TypeScript/03-use-selection-contract/src/data.ts

```ts
import data from './courses.json';
import { isCategory, type Course } from './model';
export const courses: Course[] = data.map((row) => {
  if (!isCategory(row.category)) throw new Error('Неизвестная категория');
  return { ...row, category: row.category };
});
```

### Practical_TypeScript/03-use-selection-contract/src/main.tsx

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element is missing');
createRoot(root).render(<StrictMode><App /></StrictMode>);
```

### Practical_TypeScript/03-use-selection-contract/src/model.ts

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

### Practical_TypeScript/03-use-selection-contract/src/styles.css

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

### Practical_TypeScript/03-use-selection-contract/src/useSelection.ts

```ts
import { useState } from 'react';
export interface Selection {
  selectedId: string | null;
  select: (id: string) => void;
  reset: () => void;
}
export function useSelection(): Selection {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return { selectedId, select: (id) => setSelectedId(id), reset: () => setSelectedId(null) };
}
```

### Practical_TypeScript/03-use-selection-contract/typechecks/selection.ts

```ts
import type { Selection } from '../src/useSelection';
function check(selection: Selection): void {
  selection.select('react');
  selection.reset();
  const id: string | null = selection.selectedId;
  void id;
  // @ts-expect-error select принимает строковый id.
  selection.select(123);
}
void check;
```

### Practical_TypeScript/03-use-selection-contract/vite.config.mjs

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Practical_TypeScript/03-use-selection-contract',
  base: './',
});
```
