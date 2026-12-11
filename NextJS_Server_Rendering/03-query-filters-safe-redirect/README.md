# 03. Навигация, query и безопасный redirect

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/03-query-filters-safe-redirect) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/332be072f5aaf84455582da3e564d9bf34056391)

Категория читается из await searchParams и проверяется по списку известных значений. Link формирует URL фильтра, а не скрытое локальное состояние. queryWithoutCategory сохраняет остальные параметры, включая повторяющиеся; GET-кнопка сброса не передаёт category. Back возвращает URL и соответствующий список. /courses по умолчанию перенаправляет в /catalog. safeReturnTo допускает локальный путь, отклоняет схемы, //, обратный слеш, управляющие символы, опасные закодированные разделители и повторный переход на /courses; при отказе возвращает /catalog. Повторяющийся returnTo также отклоняется.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Зависимости устанавливаются один раз из корня `TechOrda`:

```bash
npm ci
```

Production, из папки этого задания:

```bash
npm run build
npm run start
```

Адрес: `http://127.0.0.1:5303/catalog`; дополнительный маршрут — `/about`. Dev-режим: `npm run dev` из этой папки либо `npm run dev:03` из `NextJS_Server_Rendering`. Проверка типов: `npm run typecheck` выполняет `next typegen && tsc --noEmit`. Static export не используется.

Для проверки искусственной ошибки выполните в другом терминале из папки этого задания:

```bash
npm run error:on
```

Откройте `/catalog/react`. Затем отключите ошибку и нажмите «Повторить»:

```bash
npm run error:off
```

Флаг `.lab-error` игнорируется Git и читается при запросе. В Next.js 16.5.1 используем `retry()`: он заново получает серверное содержимое; `reset()` только сбрасывает состояние boundary. [Документация error.tsx](https://nextjs.org/docs/app/api-reference/file-conventions/error).

Примеры URL: `/catalog?category=frontend&keep=1&tag=a&tag=b`, `/courses`, `/courses?returnTo=%2Fabout`, `/courses?returnTo=https%3A%2F%2Fevil.invalid`. Сброс удаляет только category. Консервативная проверка redirect может отклонить и некоторые локальные адреса с опасными кодировками.

## Самопроверка

11 декабря 2026 года: `next typegen && tsc --noEmit`, `next build` и проверка через `next start` — **PASS**. Проверены ширина 320 px и отсутствие hydration mismatch.

Восстановление category при прямом входе и Back; сброс сохраняет keep=1 и оба tag=a/tag=b. Проверено 11 небезопасных returnTo, два разрешённых локальных адреса и повторяющийся returnTo. Внешнего redirect нет.

[Production build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Результаты проверок](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **155 непустых строк**. Не учитываются пустые строки, отдельные комментарии, JSON fixtures, готовый стенд, зависимости и build. Публичный серверный деплой по условию необязателен; для этих отдельных решений до 250 строк приложены исходники и команды запуска.

## Версии

Next.js 16.5.1, React / React DOM 19.3.1, TypeScript 7.0.2, @types/node 24.19.5, @types/react 19.3.3, @types/react-dom 19.3.0. Для стенда — ws 8.18.3, как в условии. Cache Components явно выключены (`cacheComponents: false`); эти шаги импортируют локальный JSON. Проверки TypeScript 7 выполняются поддерживаемым в этой версии Next.js CLI checker. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)
