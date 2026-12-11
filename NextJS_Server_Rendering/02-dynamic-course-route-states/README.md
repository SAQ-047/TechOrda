# 02. Динамическая карточка и состояния маршрута

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/02-dynamic-course-route-states) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/32a43a6b073f93341f94b7798065bea7a6a72e63)

Карточка /catalog/[id] получает params как Promise и ищет курс по id. Неизвестный id вызывает notFound(), а не успешную пустую карточку. В этом сегменте раздельные loading.tsx, error.tsx и not-found.tsx. Серверный загрузчик ждёт 800 мс. connection() оставляет чтение локального переключателя на время HTTP-запроса, поэтому флаг работает и после production-сборки. Общая навигация остаётся выше boundary.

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

Адрес: `http://127.0.0.1:5302/catalog`; дополнительный маршрут — `/about`. Dev-режим: `npm run dev` из этой папки либо `npm run dev:02` из `NextJS_Server_Rendering`. Проверка типов: `npm run typecheck` выполняет `next typegen && tsc --noEmit`. Static export не используется.

Для проверки искусственной ошибки выполните в другом терминале из папки этого задания:

```bash
npm run error:on
```

Откройте `/catalog/react`. Затем отключите ошибку и нажмите «Повторить»:

```bash
npm run error:off
```

Флаг `.lab-error` игнорируется Git и читается при запросе. В Next.js 16.5.1 используем `retry()`: он заново получает серверное содержимое; `reset()` только сбрасывает состояние boundary. [Документация error.tsx](https://nextjs.org/docs/app/api-reference/file-conventions/error).

## Самопроверка

11 декабря 2026 года: `next typegen && tsc --noEmit`, `next build` и проверка через `next start` — **PASS**. Проверены ширина 320 px и отсутствие hydration mismatch.

Виден loading перед готовой карточкой; React и TypeScript (0 мест) открываются напрямую. Неизвестный id даёт отдельный not-found. После error:on показан error boundary; после error:off кнопка «Повторить» восстанавливает карточку без замены общего header.

[Production build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Результаты проверок](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **108 непустых строк**. Не учитываются пустые строки, отдельные комментарии, JSON fixtures, готовый стенд, зависимости и build. Публичный серверный деплой по условию необязателен; для этих отдельных решений до 250 строк приложены исходники и команды запуска.

## Версии

Next.js 16.5.1, React / React DOM 19.3.1, TypeScript 7.0.2, @types/node 24.19.5, @types/react 19.3.3, @types/react-dom 19.3.0. Для стенда — ws 8.18.3, как в условии. Cache Components явно выключены (`cacheComponents: false`); эти шаги импортируют локальный JSON. Проверки TypeScript 7 выполняются поддерживаемым в этой версии Next.js CLI checker. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)
