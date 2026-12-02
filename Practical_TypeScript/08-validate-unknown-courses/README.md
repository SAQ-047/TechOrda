# 08. Runtime-проверка внешних данных

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/08-validate-unknown-courses) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/79610ff75884bb13ab137adcba25d0412cdecf36)

parseCourses принимает unknown и возвращает discriminated union: ok/data либо ok/error. Проверяются массив, объект каждой строки, непустые после trim id/title, известная category, целые seats>=0 и version>=1. На первой ошибке возвращаются путь и описание; частично проверенный массив наружу не выдаётся. Course[] создаётся из проверенных полей, приведений типа нет.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:08
```

[Локальное приложение](http://127.0.0.1:5208/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-08-validate-unknown-courses
npm run build --workspace=techorda-ts-08-validate-unknown-courses
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:08` (порт 4208). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

courses.json принят, invalid-courses.json даёт [0].title. Проверены 13 отдельных невалидных входов, включая [1].id после корректной первой строки, числа-строки, отрицательные/дробные числа и пустые строки. Пустой массив принят. В UI повреждённые данные не выводятся как список.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 1; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

Собственный HTML/CSS/JS/TS/TSX/MJS: **95 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

## Версии

TypeScript 7.0.2, React / React DOM 19.3.1, @types/react 19.3.3, @types/react-dom 19.3.0, Vite 8.3.6, @vitejs/plugin-react 6.3.0. Node.js 20.20.2, npm 10.9.4. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)
