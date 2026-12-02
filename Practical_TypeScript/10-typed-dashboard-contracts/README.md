# 10. Контракты типизированного dashboard

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/10-typed-dashboard-contracts) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/1bf1af8d144bcea5ef03b1db4469b128a3ef8b06)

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
