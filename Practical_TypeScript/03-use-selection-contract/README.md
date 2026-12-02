# 03. Тип результата custom hook

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/03-use-selection-contract) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/d2c684b9aa54024af8afdf10a7114f9285eaf4a7)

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
