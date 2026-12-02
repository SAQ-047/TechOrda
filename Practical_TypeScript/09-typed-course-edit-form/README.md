# 09. Типизированная форма редактирования

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/09-typed-course-edit-form) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/8c1fb926b67d2b28db6fe9c69a4fef32708ef069)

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
