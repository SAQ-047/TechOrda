# 13. Incremental Static Regeneration

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/13-incremental-static-regeneration) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/ed25cbb831a21f4eb9338b82d9cd061842f450b7)

Статический /isr-catalog задаёт revalidate: 10 и читает backend через force-cache с next.revalidate: 10. no-store в этой стратегии отсутствует. Backend нужен во время build. После истечения интервала обновление запускается запросом: первый ответ может остаться старым, пока новая страница формируется в фоне. Следующий запрос после завершения обновления получает новый снимок. Это ISR, а не no-store и не таймер, автоматически обновляющий открытый браузер каждые 10 секунд.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` скопируйте серверный адрес:

```bash
cp NextJS_Server_Rendering/13-incremental-static-regeneration/.env.example NextJS_Server_Rendering/13-incremental-static-regeneration/.env.local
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

Базовый адрес: `http://127.0.0.1:5313`. Маршруты: `/isr-catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:13` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Сценарий изменения источника

Сначала запросите страницу и зафиксируйте старое название. Затем измените только backend:

```bash
curl --request PATCH http://127.0.0.1:3001/courses/react --header 'Content-Type: application/json' --data '{"title":"React — новое название"}'
curl --silent --show-error http://127.0.0.1:3001/courses/react
```

Это свежий ответ backend. Отдельно проверяйте HTML соответствующего маршрута новым HTTP-запросом. Не считайте клиентский переход из Router Cache доказательством server cache; в браузере используйте полную перезагрузку.

```bash
curl --silent --show-error http://127.0.0.1:5313/isr-catalog
sleep 11
curl --silent --show-error http://127.0.0.1:5313/isr-catalog
```

Повторите запрос после завершения обновления. Интервал отсчитывается от актуального кэшированного снимка, а не от произвольного момента изменения backend.

| Этап | Источник | Название | Кэш страницы |
| --- | --- | --- | --- |
| Исходный снимок | /isr-catalog | React-интерфейсы | HIT |
| После PATCH | backend | React — ISR обновление 13 | — |
| До интервала | /isr-catalog | React-интерфейсы | HIT |
| Первый запрос после интервала | /isr-catalog | React-интерфейсы | STALE |
| После регенерации | /isr-catalog | React — ISR обновление 13 | HIT |

Между старым и новым результатом повторного build не было. Успешное фоновое обновление создаёт новый снимок для следующих запросов; оно не переписывает ответ, уже полученный клиентом.

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **121 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [ISR без Cache Components](https://nextjs.org/docs/app/guides/incremental-static-regeneration)
