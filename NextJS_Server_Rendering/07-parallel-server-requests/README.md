# 07. Параллельные серверные запросы

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/07-parallel-server-requests) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/e227aa67fb2bb66439fe0bddd59429470cdb6631)

Один серверный загрузчик сравнивает одинаковые GET /courses?delay=700 и /courses/react?delay=700. В режиме parallel оба вызова создаются до await Promise.all; в sequential второй начинается после await первого. Журнал фиксирует start/end/error с относительным временем и идентификатором запуска, также выводится в server log. Результаты показаны только после успешного завершения обоих источников. Любая ошибка пробрасывается в error boundary всей страницы; ошибка не заменяется пустым успешным массивом. Promise.all не отменяет уже начатый второй запрос при отказе первого.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Зависимости устанавливаются один раз из корня `TechOrda`:

```bash
npm ci
```

Из корня `TechOrda` подготовьте серверную переменную:

```bash
cp NextJS_Server_Rendering/07-parallel-server-requests/.env.example NextJS_Server_Rendering/07-parallel-server-requests/.env.local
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

Адрес: `http://127.0.0.1:5307/catalog`; дополнительный маршрут — `/about`. Dev-режим: `npm run dev` из этой папки либо `npm run dev:07` из `NextJS_Server_Rendering`. Проверка типов: `npm run typecheck` выполняет `next typegen && tsc --noEmit`. Static export не используется.

## Сравнение

Одинаковые данные и `delay=700` у обоих источников. Время измеряет загрузчик, а не весь путь браузер/сеть/отрисовка.

| Прогон | Parallel | Sequential |
| --- | --- | --- |
| 1 | 715 мс | 1416 мс |
| 2 | 723 мс | 1417 мс |

Это наблюдения данного production-запуска, а не обещание фиксированного ускорения. Параллельное ожидание перекрывает независимые задержки; не ускоряет каждый запрос само по себе.

URL: `/catalog?strategy=parallel`, `/catalog?strategy=sequential`; для отказа одного источника добавьте `&fail=list` или `&fail=card`. Политика ошибки — вся страница, без частичного успешного результата. Навигация общего layout доступна и при ошибке.

## Самопроверка

11 декабря 2026 года: `next typegen && tsc --noEmit`, `next build` и проверка через `next start` — **PASS**. Проверены ширина 320 px и отсутствие hydration mismatch.

В двух параллельных прогонах оба start предшествуют первому end. Последовательный журнал имеет порядок list:start → list:end → card:start → card:end. Проверены четыре комбинации strategy/fail: ошибка любого источника скрывает оба результата, навигация остаётся доступной.

[Production build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Результаты проверок](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **156 непустых строк**. Не учитываются пустые строки, отдельные комментарии, JSON fixtures, готовый стенд, зависимости и build. Публичный серверный деплой по условию необязателен; для этих отдельных решений до 250 строк приложены исходники и команды запуска.

## Версии

Next.js 16.5.1, React / React DOM 19.3.1, TypeScript 7.0.2, @types/node 24.19.5, @types/react 19.3.3, @types/react-dom 19.3.0. Для стенда — ws 8.18.3, как в условии. Cache Components явно выключены (`cacheComponents: false`); для серверных fetch используется `no-store` без revalidation. Проверки TypeScript 7 выполняются поддерживаемым в этой версии Next.js CLI checker. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)
