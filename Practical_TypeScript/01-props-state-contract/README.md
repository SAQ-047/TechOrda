# 01. Props и состояние карточки

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/01-props-state-contract) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/d06f7e3bfacb9f827ebab4e61f732c6076171036)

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
