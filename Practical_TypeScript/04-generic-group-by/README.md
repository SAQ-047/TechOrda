# 04. Generic-функция группировки

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/04-generic-group-by) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/feff9b1316c2739a5f8d8781c1fb9b4e564456ec)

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
