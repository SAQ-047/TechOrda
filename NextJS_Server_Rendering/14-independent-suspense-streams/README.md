# 14. Независимые секции Suspense

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/14-independent-suspense-streams) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/9204a663a5db0482e87edbdb10b3a0746e39ce84)

Страница сразу возвращает заголовок и две отдельные Suspense-границы. Независимые async Server Components сами запускают GET /courses с delay=200 и delay=1800, без общего await выше границ. Fallback различимы по секциям. Журнал фиксирует start/end/error одного запуска. Ошибка источника превращается в отдельное сообщение этой секции и не выдаётся за loading или успешный пустой ответ; соседняя секция остаётся доступной. Время появления в браузере зависит также от транспорта, буферизации, JavaScript и планирования React, поэтому точный визуальный интервал не обещается.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` скопируйте серверный адрес:

```bash
cp NextJS_Server_Rendering/14-independent-suspense-streams/.env.example NextJS_Server_Rendering/14-independent-suspense-streams/.env.local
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

Базовый адрес: `http://127.0.0.1:5314`. Маршруты: `/stream-catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:14` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Streaming

```bash
curl --no-buffer http://127.0.0.1:5314/stream-catalog
```

В конкретном прямом HTTP-запросе заголовок и два fallback получены через 114 мс, готовая быстрая секция — через 332 мс, медленная — через 1926 мс. Это измерения данного запуска, а не гарантированный визуальный интервал. Браузерная проверка подтвердила одновременную видимость готовой быстрой секции и fallback медленной.

| Источник | Событие | От начала server render |
| --- | --- | --- |
| fast | start | 0 мс |
| slow | start | 4 мс |
| fast | end | 303 мс |
| slow | end | 1891 мс |

Оба start предшествуют первому end. Для ошибок используйте `/stream-catalog?fail=fast` и `?fail=slow`: неуспешная секция показывает error, соседняя завершается независимо. Полный журнал прихода HTTP chunks сохранён в verification.json. Прокси/браузер могут объединять chunks; Suspense не обещает показ ровно на отметке 200 или 1800 мс.

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **134 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [Streaming](https://nextjs.org/docs/app/guides/streaming)
