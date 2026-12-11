# 09. Инвалидация каталога по тегу

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/09-tag-cache-invalidation) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/3b91a2b4413a3ab70ae8dc978d60ff24a40be72f)

Чтение каталога явно кэшируется и помечается тегом catalog-courses. Только локальный POST /api/invalidate вызывает `revalidateTag(COURSES_TAG, 'max')` с двухаргументной сигнатурой Next.js 16.5.1. Выбран profile max: следующий запрос может вернуть старый результат и запустить обновление; последующий запрос после завершения получит свежие данные. Обработчик проверяет INVALIDATION_SECRET из окружения сервера. Секрет не передаётся в props, URL, клиентский JavaScript или ответ API. Значение тега фиксировано на сервере. GET не реализован и возвращает 405; неавторизованный POST — 403. Обычная GET-навигация кэш не инвалидирует.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` скопируйте серверный адрес:

```bash
cp NextJS_Server_Rendering/09-tag-cache-invalidation/.env.example NextJS_Server_Rendering/09-tag-cache-invalidation/.env.local
```

В отдельном терминале из `NextJS_Server_Rendering`:

```bash
npm run stand
```

Данные этого шага запрашиваются на runtime; для production-проверки стенд должен работать.

Перед запуском Next.js задайте локальный секрет в окружении его процесса (Bash, ввод скрыт):

```bash
read -rs -p "INVALIDATION_SECRET: " INVALIDATION_SECRET
export INVALIDATION_SECRET
```

Значение остаётся в окружении терминала и не сохраняется в Git. Для команды invalidation в другом терминале задайте тот же секрет тем же способом.

Production, из папки этого задания; Next.js перед очисткой должен быть остановлен:

```bash
rm -rf .next
npm run build
npm run start
```

Для чистого сравнения удаляется только сгенерированная .next: Data Cache может переживать обычный rebuild. Исходники и fixture сохраняются.

Базовый адрес: `http://127.0.0.1:5309`. Маршруты: `/catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:09` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Сценарий изменения источника

Сначала запросите страницу и зафиксируйте старое название. Затем измените только backend:

```bash
curl --request PATCH http://127.0.0.1:3001/courses/react --header 'Content-Type: application/json' --data '{"title":"React — новое название"}'
curl --silent --show-error http://127.0.0.1:3001/courses/react
```

Это свежий ответ backend. Отдельно проверяйте HTML соответствующего маршрута новым HTTP-запросом. Не считайте клиентский переход из Router Cache доказательством server cache; в браузере используйте полную перезагрузку.

После PATCH и фиксации старого результата вызовите из папки задания:

```bash
npm run invalidate
```

CLI читает INVALIDATION_SECRET из окружения и отправляет POST с Authorization header. Сервер возвращает только имя тега и профиль, без секрета. При отсутствии серверного секрета возвращается 503. Затем запросите `/catalog`: при profile max первый ответ может остаться старым. Дождитесь завершения фонового обновления и повторите запрос; открытую страницу перезагрузите. Route Handler не отправляет обновление в уже открытый браузер автоматически.

| Этап | Источник | Название | Кэш страницы |
| --- | --- | --- | --- |
| До изменения | /catalog | React-интерфейсы | — |
| После PATCH | backend | React — тег обновлён 09 | — |
| До invalidation | /catalog | React-интерфейсы | — |
| После GET /about, GET invalidation и неверного POST | /catalog | React-интерфейсы | — |
| Первый запрос после POST | /catalog | React-интерфейсы | — |
| После фонового обновления | /catalog | React — тег обновлён 09 | — |

Проверено: GET /api/invalidate — **405**, POST с неверным секретом — **403**, корректный CLI POST — **200**. [Результат CLI](evidence/invalidation-command.txt).

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **143 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag)
