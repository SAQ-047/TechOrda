# 07. DTO в модель интерфейса

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/07-dto-ui-model) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/a2dc4544a9a44760f1a1180687e606404a72d5e2)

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
