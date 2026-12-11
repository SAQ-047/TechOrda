# 08. Явные стратегии кэширования

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/08-explicit-fetch-cache) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/37ad3d01b11eedfb78b4e45195addc45168f7c71)

Оба маршрута рендерятся на каждом запросе после connection(), чтобы отдельно наблюдать Data Cache. /fresh-catalog явно использует cache: no-store; /cached-catalog — cache: force-cache и next.revalidate: 10. Противоречащих опций в одном fetch нет. Свежий HTTP-ответ backend и HTML страницы фиксируются отдельно: новый server render может использовать старые данные из Data Cache. Все наблюдения получены через production build/start и новые HTTP-запросы, без влияния клиентского Router Cache.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` скопируйте серверный адрес:

```bash
cp NextJS_Server_Rendering/08-explicit-fetch-cache/.env.example NextJS_Server_Rendering/08-explicit-fetch-cache/.env.local
```

В отдельном терминале из `NextJS_Server_Rendering`:

```bash
npm run stand
```

Данные этого шага запрашиваются на runtime; для production-проверки стенд должен работать.

Production, из папки этого задания; Next.js перед очисткой должен быть остановлен:

```bash
rm -rf .next
npm run build
npm run start
```

Для чистого сравнения удаляется только сгенерированная .next: Data Cache может переживать обычный rebuild. Исходники и fixture сохраняются.

Базовый адрес: `http://127.0.0.1:5308`. Маршруты: `/fresh-catalog`, `/cached-catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:08` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Сценарий изменения источника

Сначала запросите страницу и зафиксируйте старое название. Затем измените только backend:

```bash
curl --request PATCH http://127.0.0.1:3001/courses/react --header 'Content-Type: application/json' --data '{"title":"React — новое название"}'
curl --silent --show-error http://127.0.0.1:3001/courses/react
```

Это свежий ответ backend. Отдельно проверяйте HTML соответствующего маршрута новым HTTP-запросом. Не считайте клиентский переход из Router Cache доказательством server cache; в браузере используйте полную перезагрузку.

```bash
curl --silent --show-error http://127.0.0.1:5308/fresh-catalog
curl --silent --show-error http://127.0.0.1:5308/cached-catalog
sleep 11
curl --silent --show-error http://127.0.0.1:5308/cached-catalog
```

После первого запроса по истечении интервала дождитесь обновления и повторите запрос. Штамп «Снимок страницы» меняется при новом render, но сам по себе не доказывает свежесть данных.

| Этап | Источник | Название | Кэш страницы |
| --- | --- | --- | --- |
| До PATCH | backend | React-интерфейсы | — |
| До PATCH | /cached-catalog | React-интерфейсы | — |
| После PATCH | backend | React — явный кэш 08 | — |
| После PATCH | /fresh-catalog | React — явный кэш 08 | — |
| До истечения 10 с | /cached-catalog | React-интерфейсы | — |
| Первый после интервала | /cached-catalog | React-интерфейсы | — |
| После завершения обновления | /cached-catalog | React — явный кэш 08 | — |

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **130 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [Кэширование без Cache Components](https://nextjs.org/docs/app/guides/caching-without-cache-components)
