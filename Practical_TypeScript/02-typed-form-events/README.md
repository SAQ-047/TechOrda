# 02. События и значения формы

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/02-typed-form-events) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/2f25f2153f501d880f3dfd716377463280e3f884)

ChangeEvent<HTMLInputElement> типизирует чтение currentTarget.name/value, FormEvent<HTMLFormElement> — submit с preventDefault. Draft хранит seats строкой. Пустая строка проверяется до Number: пустой ввод не становится нулём. Только целое число >= 0 и непустое название после trim передаются в onSave. Родитель создаёт новую запись; при ошибке запись и draft сохраняются.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:02
```

[Локальное приложение](http://127.0.0.1:5202/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-02-typed-form-events
npm run build --workspace=techorda-ts-02-typed-form-events
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:02` (порт 4202). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

Пустая строка, пробелы, -1, 1.5 и many отклонены с сообщением; исходная запись не меняется, введённый draft остаётся. 0 сохранён именно как number. После успешного сохранения отмена возвращает актуальные сохранённые значения.


Собственный HTML/CSS/JS/TS/TSX/MJS: **112 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

## Версии

TypeScript 7.0.2, React / React DOM 19.3.1, @types/react 19.3.3, @types/react-dom 19.3.0, Vite 8.3.6, @vitejs/plugin-react 6.3.0. Node.js 20.20.2, npm 10.9.4. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)
