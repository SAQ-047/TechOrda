# 06. Загрузка данных в Server Component

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/06-server-course-fetch) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/0c81c6cd9b32c97c87dc4c4c30e2ea7bd1149993)

Server Component /catalog ожидает getJson, проверяет response.ok и передаёт JSON как unknown в parseCourses. Проверяются все обязательные поля, категория и целочисленные seats/version; массив принимается только целиком. Единственный адрес источника читается в server-only модуле из COURSE_API_URL, без NEXT_PUBLIC. fetch использует cache: no-store и timeout 4 секунды. Пустой массив даёт empty state; HTTP 500, невалидный JSON-контракт и остановка стенда попадают в error boundary. connection() выполняется до обращения к backend, поэтому build не требует работающего стенда.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Зависимости устанавливаются один раз из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` подготовьте серверную переменную:

```bash
cp NextJS_Server_Rendering/06-server-course-fetch/.env.example NextJS_Server_Rendering/06-server-course-fetch/.env.local
```

В отдельном терминале из `NextJS_Server_Rendering` запустите предоставленный стенд:

```bash
npm run stand
```

Он слушает `http://127.0.0.1:3001`. Стенд скопирован из условия без изменений; его зависимости тоже находятся в корневом node_modules.

Production, из папки этого задания:

```bash
npm run build
npm run start
```

Адрес: `http://127.0.0.1:5306/catalog`; дополнительный маршрут — `/about`. Dev-режим: `npm run dev` из этой папки либо `npm run dev:06` из `NextJS_Server_Rendering`. Проверка типов: `npm run typecheck` выполняет `next typegen && tsc --noEmit`. Static export не используется.

## Прямой HTTP-запрос

```bash
curl --silent --show-error http://127.0.0.1:5306/catalog
```

[Сохранённый фрагмент HTTP-ответа](evidence/http-catalog.txt) содержит `<li>React-интерфейсы...` и остальные курсы. Backend запрашивает сервер Next.js; браузер получает HTML/RSC и не обязан обращаться к backend самостоятельно. При streaming HTML может содержать loading и последующие пакеты содержимого. После начала streaming заголовок HTTP 200 сам по себе не доказывает успех данных — error boundary проверяется отдельно. Backend URL не попадает в клиентские chunks.

Сценарии: `/catalog?mode=empty`, `?mode=invalid`, `?mode=error`. Для остановки стенда — Ctrl+C в его терминале; затем повторный `npm run stand` и кнопка «Повторить».

## Самопроверка

11 декабря 2026 года: `next typegen && tsc --noEmit`, `next build` и проверка через `next start` — **PASS**. Проверены ширина 320 px и отсутствие hydration mismatch.

Прямой HTTP-ответ /catalog содержит HTML списка курсов. В браузере нет запросов к порту backend 3001. Проверены пустой/повреждённый fixture и HTTP 500; при ошибке не показан успешный список. Остановка стенда даёт error state за 125 мс в этом прогоне; после повторного запуска retry восстанавливает список.

[Production build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Результаты проверок](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **124 непустых строк**. Не учитываются пустые строки, отдельные комментарии, JSON fixtures, готовый стенд, зависимости и build. Публичный серверный деплой по условию необязателен; для этих отдельных решений до 250 строк приложены исходники и команды запуска.

## Версии

Next.js 16.5.1, React / React DOM 19.3.1, TypeScript 7.0.2, @types/node 24.19.5, @types/react 19.3.3, @types/react-dom 19.3.0. Для стенда — ws 8.18.3, как в условии. Cache Components явно выключены (`cacheComponents: false`); для серверных fetch используется `no-store` без revalidation. Проверки TypeScript 7 выполняются поддерживаемым в этой версии Next.js CLI checker. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)
