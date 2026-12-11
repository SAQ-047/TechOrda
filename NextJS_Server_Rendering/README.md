# Next.js, Server Components и стратегии рендеринга

Пятнадцать самостоятельных решений: 01–07 из первого этапа и 08–15 из следующих восьми приложений. Папки 01–05 последовательно добавляют возможности каталога; 06–15 — отдельные серверные лаборатории загрузки, кэша, hydration, ISR и streaming. Каждый шаг сохраняется отдельным коммитом, имеет README, полный код в LMS.md и evidence проверки.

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
| 08. Явные стратегии кэширования | [08-explicit-fetch-cache](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/08-explicit-fetch-cache) | [`37ad3d0`](https://github.com/SAQ-047/TechOrda/commit/37ad3d01b11eedfb78b4e45195addc45168f7c71) | `npm run dev:08` | `npm run start:08` · :5308 |
| 09. Инвалидация каталога по тегу | [09-tag-cache-invalidation](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/09-tag-cache-invalidation) | [`3b91a2b`](https://github.com/SAQ-047/TechOrda/commit/3b91a2b4413a3ab70ae8dc978d60ff24a40be72f) | `npm run dev:09` | `npm run start:09` · :5309 |
| 10. Согласованный server/client render часов | [10-hydration-clock](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/10-hydration-clock) | [`30a80dc`](https://github.com/SAQ-047/TechOrda/commit/30a80dc36709510e4ebc4856ca3c2e6a8c1d1daf) | `npm run dev:10` | `npm run start:10` · :5310 |
| 11. Динамический live-каталог | [11-dynamic-live-catalog](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/11-dynamic-live-catalog) | [`cc300bd`](https://github.com/SAQ-047/TechOrda/commit/cc300bd3aee720f47e01e1ff7a3c292298d67606) | `npm run dev:11` | `npm run start:11` · :5311 |
| 12. Статические карточки курсов | [12-static-course-generation](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/12-static-course-generation) | [`b92ba92`](https://github.com/SAQ-047/TechOrda/commit/b92ba924960a7b65512a1cc97ac7a90ab86ff5a9) | `npm run dev:12` | `npm run start:12` · :5312 |
| 13. Incremental Static Regeneration | [13-incremental-static-regeneration](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/13-incremental-static-regeneration) | [`ed25cbb`](https://github.com/SAQ-047/TechOrda/commit/ed25cbb831a21f4eb9338b82d9cd061842f450b7) | `npm run dev:13` | `npm run start:13` · :5313 |
| 14. Независимые секции Suspense | [14-independent-suspense-streams](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/14-independent-suspense-streams) | [`9204a66`](https://github.com/SAQ-047/TechOrda/commit/9204a663a5db0482e87edbdb10b3a0746e39ce84) | `npm run dev:14` | `npm run start:14` · :5314 |
| 15. Карта стратегий рендеринга | [15-rendering-strategy-map](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/15-rendering-strategy-map) | [`f94187f`](https://github.com/SAQ-047/TechOrda/commit/f94187fd525f3ddfdfa6568e21be2345b02535d6) | `npm run dev:15` | `npm run start:15` · :5315 |

Общие команды из этой папки: `npm run typecheck` и `npm run build`. Production-проверка каждого шага — после build через `npm run start:NN`. Next.js 16.5.1, App Router, TypeScript; без Tailwind и React Compiler. Основа создана через create-next-app@16.5.1 с TypeScript/App Router и адаптирована к общему npm workspace. Cache Components явно выключены. Static export и GitHub Pages для серверного поведения не используются.

## Локальный backend

Скопируйте .env.example в .env.local внутри выбранного шага. Значение COURSE_API_URL серверное, без NEXT_PUBLIC. В другом терминале из папки курса:

```bash
npm run stand
```

Это готовый стенд из задания без изменений, http://127.0.0.1:3001. Исходные и повреждённые данные вымышленные; записи стенда хранятся в памяти. Для 06–09, 11 и 14 backend читается на runtime. Для 13 и 15 стенд нужен уже во время build: эти шаги создают ISR-каталог при сборке. Задания 10 и 12 работают с локальными компонентами/fixtures и не требуют backend. Для общей сборки сначала запустите стенд и задайте COURSE_API_URL в окружении терминала сборки.

## Результаты проверки

11 декабря 2026 года: чистый `npm ci`, все 15 проверок типов, production-сборки и все 15 браузерных сценариев через next start — PASS. Дополнительно [успешно собраны предыдущие 22 приложения React/TypeScript](evidence/shared-tooling.txt). Подробности и реальные журналы находятся в evidence каждого задания. Каждое решение содержит менее 250 непустых строк собственного кода.

## Продолжение 08–15

Версии зависимостей сохранены; добавлены только восемь workspace-пакетов. 11 декабря 2026 года все 15 шагов прошли проверку типов. Новые восемь шагов отдельно проверены через production build/start, с PATCH источника и реальными 10-секундными интервалами. У исправленных часов проверена задержка JavaScript 2000 мс. Для SSG выполнены build с изменённым fixture и финальный build с восстановленным fixture. Логи и наблюдения находятся в evidence соответствующего шага.

Общий production build из папки курса (стенд уже работает в другом терминале):

```bash
export COURSE_API_URL=http://127.0.0.1:3001
npm run build
```

Для cache-экспериментов сравнивайте свежий backend и новые HTTP-ответы страниц. Клиентский Router Cache, Data Cache и статический HTML — разные уровни; переключение ссылкой само по себе не заменяет production-проверку.

[Чистая установка общего lockfile для всех 15 шагов](evidence/install-15-workspaces.txt) · [Проверка типов 01–15](evidence/typecheck-01-15.txt)
