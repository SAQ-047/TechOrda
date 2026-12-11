# 11. Динамический live-каталог

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/11-dynamic-live-catalog) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/cc300bd3aee720f47e01e1ff7a3c292298d67606)

Маршрут /live-catalog явно задаёт dynamic: force-dynamic и читает /courses с cache: no-store. Каждый новый HTTP-запрос выполняет Server Component, ожидает backend, проверяет response.ok и Course[], затем формирует HTML/RSC. Здесь данные и снимок страницы относятся к текущему запросу. Они не являются значениями, вычисленными при build; изменение title на стенде видно следующим запросом без rebuild или перезапуска Next.js.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` скопируйте серверный адрес:

```bash
cp NextJS_Server_Rendering/11-dynamic-live-catalog/.env.example NextJS_Server_Rendering/11-dynamic-live-catalog/.env.local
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

Базовый адрес: `http://127.0.0.1:5311`. Маршруты: `/live-catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:11` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Сценарий изменения источника

Сначала запросите страницу и зафиксируйте старое название. Затем измените только backend:

```bash
curl --request PATCH http://127.0.0.1:3001/courses/react --header 'Content-Type: application/json' --data '{"title":"React — новое название"}'
curl --silent --show-error http://127.0.0.1:3001/courses/react
```

Это свежий ответ backend. Отдельно проверяйте HTML соответствующего маршрута новым HTTP-запросом. Не считайте клиентский переход из Router Cache доказательством server cache; в браузере используйте полную перезагрузку.

| Этап | Источник | Название | Кэш страницы |
| --- | --- | --- | --- |
| Первый запрос | /live-catalog | React-интерфейсы | — |
| После PATCH | backend | React — новый запрос SSR 11 | — |
| Следующий запрос, тот же процесс | /live-catalog | React — новый запрос SSR 11 | — |

Жизненный цикл: HTTP-запрос → Server Component → fetch no-store → проверка JSON → HTML/RSC → браузер. Между этими двумя запросами build и перезапуска не было.

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **120 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [Динамический render без Cache Components](https://nextjs.org/docs/app/guides/caching-without-cache-components)
