# 15. Карта стратегий рендеринга

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/15-rendering-strategy-map) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/f94187fd525f3ddfdfa6568e21be2345b02535d6)

Три маршрута выбирают стратегию по свойствам данных. /reference использует стабильный локальный fixture и формируется при build. /catalog читает backend и допускает краткое устаревание через ISR 10 секунд. /live-catalog читает backend на каждом запросе без общего кэша. Главная страница показывает карту источников, допустимого устаревания, момента чтения и обновления. PATCH backend не изменяет отдельный локальный fixture справки; для обновления справки нужны изменение её источника и build. Авторизация не добавлялась.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` скопируйте серверный адрес:

```bash
cp NextJS_Server_Rendering/15-rendering-strategy-map/.env.example NextJS_Server_Rendering/15-rendering-strategy-map/.env.local
```

В отдельном терминале из `NextJS_Server_Rendering`:

```bash
npm run stand
```

Для этого шага стенд должен работать **до build**, потому что статический каталог читает данные при сборке.

Production, из папки этого задания; Next.js перед очисткой должен быть остановлен:

```bash
rm -rf .next
npm run build
npm run start
```

Для чистого сравнения удаляется только сгенерированная .next: Data Cache может переживать обычный rebuild. Исходники и fixture сохраняются.

Базовый адрес: `http://127.0.0.1:5315`. Маршруты: `/`, `/reference`, `/catalog`, `/live-catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:15` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Сценарий изменения источника

Сначала запросите страницу и зафиксируйте старое название. Затем измените только backend:

```bash
curl --request PATCH http://127.0.0.1:3001/courses/react --header 'Content-Type: application/json' --data '{"title":"React — новое название"}'
curl --silent --show-error http://127.0.0.1:3001/courses/react
```

Это свежий ответ backend. Отдельно проверяйте HTML соответствующего маршрута новым HTTP-запросом. Не считайте клиентский переход из Router Cache доказательством server cache; в браузере используйте полную перезагрузку.

## Карта

| Маршрут | Источник | Допустимость устаревания | Момент чтения | Обновление |
| --- | --- | --- | --- | --- |
| /reference | Локальный courses.json | До изменения справочного содержимого | Build | Изменить fixture и выполнить build |
| /catalog | GET /courses | Краткое устаревание допустимо | Build и ISR после 10 с | Новый запрос запускает регенерацию; следующий получает обновление |
| /live-catalog | GET /courses | Общий старый снимок недопустим | Каждый запрос | Новый HTTP-запрос без общего кэша |

| Этап | Источник | Название | Кэш страницы |
| --- | --- | --- | --- |
| До PATCH | /reference | React-интерфейсы | HIT |
| До PATCH | /catalog | React-интерфейсы | HIT |
| До PATCH | /live-catalog | React-интерфейсы | — |
| После PATCH | backend | React — карта стратегий 15 | — |
| Сразу после PATCH | /reference | React-интерфейсы | HIT |
| До истечения интервала | /catalog | React-интерфейсы | HIT |
| Сразу после PATCH | /live-catalog | React — карта стратегий 15 | — |
| Первый после интервала | /catalog | React-интерфейсы | STALE |
| После ISR | /catalog | React — карта стратегий 15 | HIT |
| После ISR каталога | /reference | React-интерфейсы | HIT |

Справка осталась прежней из-за отдельного локального источника, а не потому, что backend PATCH «не сработал». Для этого источника обновление — редкое редактирование fixture и rebuild; live-каталог отражает изменяемые данные каждого запроса, а обычному каталогу подходит короткое устаревание.

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **157 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [Выбор стратегий кэша](https://nextjs.org/docs/app/guides/caching-without-cache-components)
