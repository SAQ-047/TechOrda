# 05. Generic-таблица с ключом строки

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/05-generic-table-row-keys) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/ff7fc04a4f3ad66a4c3528ac64cb84b6547a3ea8)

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
