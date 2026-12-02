# 07. DTO в модель интерфейса

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/07-dto-ui-model) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/a2dc4544a9a44760f1a1180687e606404a72d5e2)

parseDTO принимает unknown и проверяет внешние course_id/course_title/seats_available. Только после успешной проверки toModel получает CourseDTO. Конвертер возвращает новую модель id/title/seats/available; available вычисляется как seats > 0. Названия внешнего контракта остаются в адаптере, а представление использует модель: изменение wire-формата не требует правок во всех UI-компонентах.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:07
```

[Локальное приложение](http://127.0.0.1:5207/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-07-dto-ui-model
npm run build --workspace=techorda-ts-07-dto-ui-model
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:07` (порт 4207). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

При 0 получено available=false, при 8 — true. Повторные преобразования дают разные объекты с эквивалентными значениями, замороженный DTO не изменяется. Повреждённый fixture отклоняется; передача unknown прямо в toModel запрещена типом.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 1; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

Собственный HTML/CSS/JS/TS/TSX/MJS: **76 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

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

### Practical_TypeScript/07-dto-ui-model/package.json

```json
{
  "name": "techorda-ts-07-dto-ui-model",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5207 --strictPort",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "build": "npm run typecheck && vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4207 --strictPort"
  }
}
```

### Practical_TypeScript/07-dto-ui-model/tsconfig.json

```json
{
  "extends": "../tsconfig.base.json",
  "include": [
    "src",
    "typechecks"
  ]
}
```

### Practical_TypeScript/07-dto-ui-model/index.html

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="data:," />
    <title>07. DTO в модель интерфейса · Практический TypeScript</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Practical_TypeScript/07-dto-ui-model/src/App.tsx

```tsx
import data from './dtos.json';
import invalid from './invalid-courses.json';
import { parseDTO, toModel } from './dto';
export default function App() {
  return <main><h1>07. DTO в модель интерфейса</h1>
    {data.map((raw, index) => {
      const input: unknown = raw;
      const dto = parseDTO(input);
      if (dto === null) return <p key={index} role="alert">Некорректный DTO</p>;
      const first = toModel(dto);
      const second = toModel(dto);
      return <section key={first.id}><h2>{first.title}</h2>
        <pre>{JSON.stringify({ dto, model: first }, null, 2)}</pre>
        <p>available: {String(first.available)}; повтор эквивалентен: {String(JSON.stringify(first) === JSON.stringify(second))}.</p>
      </section>;
    })}
    <p>Повреждённый fixture отклонён: {String(invalid.every((row) => parseDTO(row) === null))}.</p>
  </main>;
}
```

### Practical_TypeScript/07-dto-ui-model/src/dto.ts

```ts
export interface CourseDTO { course_id: string; course_title: string; seats_available: number }
export interface CourseModel { id: string; title: string; seats: number; available: boolean }
export function parseDTO(value: unknown): CourseDTO | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null;
  if (!('course_id' in value) || typeof value.course_id !== 'string' || value.course_id.trim() === '') return null;
  if (!('course_title' in value) || typeof value.course_title !== 'string' || value.course_title.trim() === '') return null;
  if (!('seats_available' in value) || typeof value.seats_available !== 'number' || !Number.isInteger(value.seats_available) || value.seats_available < 0) return null;
  return { course_id: value.course_id, course_title: value.course_title, seats_available: value.seats_available };
}
export function toModel(dto: Readonly<CourseDTO>): CourseModel {
  return { id: dto.course_id, title: dto.course_title, seats: dto.seats_available, available: dto.seats_available > 0 };
}
```

### Practical_TypeScript/07-dto-ui-model/src/dtos.json

```json
[
  {"course_id":"typescript","course_title":"Типизация данных","seats_available":0},
  {"course_id":"next","course_title":"Серверный rendering","seats_available":8}
]
```

### Practical_TypeScript/07-dto-ui-model/src/invalid-courses.json

```json
[
  {"id":"broken","title":null,"category":"frontend","seats":"many","version":1},
  {"id":12,"title":"Неверный id","category":"quality","seats":-1,"version":0}
]
```

### Practical_TypeScript/07-dto-ui-model/src/main.tsx

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element is missing');
createRoot(root).render(<StrictMode><App /></StrictMode>);
```

### Practical_TypeScript/07-dto-ui-model/src/styles.css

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

### Practical_TypeScript/07-dto-ui-model/typechecks/dto.ts

```ts
import { toModel } from '../src/dto';
function check(value: unknown): void {
  // @ts-expect-error Конвертер принимает проверенный DTO, не unknown.
  toModel(value);
}
void check;
```

### Practical_TypeScript/07-dto-ui-model/vite.config.mjs

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Practical_TypeScript/07-dto-ui-model',
  base: './',
});
```
