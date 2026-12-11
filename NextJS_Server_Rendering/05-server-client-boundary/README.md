# 05. Граница Server и Client Components

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/05-server-client-boundary) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/1c6193d4323d85a727d814d327f1333f61c69b38)

Layout, страницы, список и CourseCard остаются Server Components. Только FavoriteButton содержит use client и useState: он получает сериализуемые строки id/title и создаёт обработчик на клиенте. Обычный серверный callback через границу не передаётся. Нажатие меняет aria-pressed одной кнопки. Избранное локально для экземпляра компонента и не требует сети или авторизации. error.tsx — отдельная обязательная клиентская граница Next.js, она не превращает layout в Client Component.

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

Адрес: `http://127.0.0.1:5305/catalog`; дополнительный маршрут — `/about`. Dev-режим: `npm run dev` из этой папки либо `npm run dev:05` из `NextJS_Server_Rendering`. Проверка типов: `npm run typecheck` выполняет `next typegen && tsc --noEmit`. Static export не используется.

Для проверки искусственной ошибки выполните в другом терминале из папки этого задания:

```bash
npm run error:on
```

Откройте `/catalog/react`. Затем отключите ошибку и нажмите «Повторить»:

```bash
npm run error:off
```

Флаг `.lab-error` игнорируется Git и читается при запросе. В Next.js 16.5.1 используем `retry()`: он заново получает серверное содержимое; `reset()` только сбрасывает состояние boundary. [Документация error.tsx](https://nextjs.org/docs/app/api-reference/file-conventions/error).

## Дерево Server / Client

```mermaid
flowchart TD
  Root["RootLayout · Server"] --> Layout["CatalogLayout · Server"]
  Layout --> List["CatalogPage · Server"]
  Layout --> Detail["CoursePage · Server"]
  List --> Card["CourseCard · Server"]
  Detail --> Card
  Card --> Button["FavoriteButton · Client: id/title"]
  Layout --> Boundary["error.tsx · Client, только при ошибке"]
```

`use client` стоит на кнопке, поскольку ей нужны state и onClick. Родитель передаёт строковые props, а не функцию. Состав дочерних компонентов не меняет серверный layout.

## Самопроверка

11 декабря 2026 года: `next typegen && tsc --noEmit`, `next build` и проверка через `next start` — **PASS**. Проверены ширина 320 px и отсутствие hydration mismatch.

Карточки и кнопки работают после прямого входа и перехода Link. Space/Enter переключают aria-pressed, меняется только выбранная кнопка. Обе карточки сохраняют корректные title, неизвестный id — not-found.

[Production build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Результаты проверок](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **192 непустых строк**. Не учитываются пустые строки, отдельные комментарии, JSON fixtures, готовый стенд, зависимости и build. Публичный серверный деплой по условию необязателен; для этих отдельных решений до 250 строк приложены исходники и команды запуска.

## Версии

Next.js 16.5.1, React / React DOM 19.3.1, TypeScript 7.0.2, @types/node 24.19.5, @types/react 19.3.3, @types/react-dom 19.3.0. Для стенда — ws 8.18.3, как в условии. Cache Components явно выключены (`cacheComponents: false`); эти шаги импортируют локальный JSON. Проверки TypeScript 7 выполняются поддерживаемым в этой версии Next.js CLI checker. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)
