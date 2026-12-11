# Next.js, Server Components и стратегии рендеринга

Семь самостоятельных решений: задания 01–05 из сообщения и два серверных задания из приложений. Папки 01–05 последовательно добавляют возможности каталога; 06–07 — отдельные минимальные серверные лаборатории. Каждый шаг сохраняется отдельным коммитом, имеет README, полный код в LMS.md и evidence проверки.

Один `TechOrda/node_modules` и один корневой package-lock.json для всех курсов. Требуется Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4.

```bash
# из корня TechOrda
npm ci
cd NextJS_Server_Rendering
npm run dev:01
```

| Задание | Папка решения | Коммит | Dev | Production |
| --- | --- | --- | --- | --- |
| 01. Маршруты и общий layout | [01-app-router-layouts](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/01-app-router-layouts) | [`02d381f`](https://github.com/SAQ-047/TechOrda/commit/02d381f13b0e8d6ff240d0b200bef9df198eb8c2) | `npm run dev:01` | `npm run start:01` · :5301 |
| 02. Динамическая карточка и состояния маршрута | [02-dynamic-course-route-states](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/02-dynamic-course-route-states) | [`32a43a6`](https://github.com/SAQ-047/TechOrda/commit/32a43a6b073f93341f94b7798065bea7a6a72e63) | `npm run dev:02` | `npm run start:02` · :5302 |
| 03. Навигация, query и безопасный redirect | [03-query-filters-safe-redirect](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/03-query-filters-safe-redirect) | [`332be07`](https://github.com/SAQ-047/TechOrda/commit/332be072f5aaf84455582da3e564d9bf34056391) | `npm run dev:03` | `npm run start:03` · :5303 |
| 04. Metadata карточки курса | [04-course-metadata](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/04-course-metadata) | [`b220c29`](https://github.com/SAQ-047/TechOrda/commit/b220c29d27f18cbe53634d0fdc900969141bcc18) | `npm run dev:04` | `npm run start:04` · :5304 |
| 05. Граница Server и Client Components | [05-server-client-boundary](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/05-server-client-boundary) | [`1c6193d`](https://github.com/SAQ-047/TechOrda/commit/1c6193d4323d85a727d814d327f1333f61c69b38) | `npm run dev:05` | `npm run start:05` · :5305 |
| 06. Загрузка данных в Server Component | [06-server-course-fetch](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/06-server-course-fetch) | [`0c81c6c`](https://github.com/SAQ-047/TechOrda/commit/0c81c6cd9b32c97c87dc4c4c30e2ea7bd1149993) | `npm run dev:06` | `npm run start:06` · :5306 |
| 07. Параллельные серверные запросы | [07-parallel-server-requests](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/07-parallel-server-requests) | [`e227aa6`](https://github.com/SAQ-047/TechOrda/commit/e227aa67fb2bb66439fe0bddd59429470cdb6631) | `npm run dev:07` | `npm run start:07` · :5307 |

Общие команды из этой папки: `npm run typecheck` и `npm run build`. Production-проверка каждого шага — после build через `npm run start:NN`. Next.js 16.5.1, App Router, TypeScript; без Tailwind и React Compiler. Основа создана через create-next-app@16.5.1 с TypeScript/App Router и адаптирована к общему npm workspace. Cache Components явно выключены. Static export и GitHub Pages для серверного поведения не используются.

## Локальный backend для 06–07

Скопируйте .env.example в .env.local внутри выбранного шага. Значение COURSE_API_URL серверное, без NEXT_PUBLIC. В другом терминале из папки курса:

```bash
npm run stand
```

Это готовый стенд из задания без изменений, http://127.0.0.1:3001. Исходные и повреждённые данные вымышленные; записи стенда хранятся в памяти. Для build он не требуется, потому что серверные лаборатории читают данные после connection() на запросе. Для start-проверки стенд должен работать.

## Результаты проверки

11 декабря 2026 года: чистый `npm ci`, все семь проверок типов, все семь production-сборок и все семь браузерных сценариев через next start — PASS. Дополнительно [успешно собраны предыдущие 22 приложения React/TypeScript](evidence/shared-tooling.txt). Подробности и реальные журналы находятся в evidence каждого задания. Каждое решение содержит менее 250 непустых строк собственного кода.
