# 10. Согласованный server/client render часов

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/10-hydration-clock) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/30a80dc36709510e4ebc4856ca3c2e6a8c1d1daf)

Исходный hydration-clock сохранён отдельным компонентом examples/broken-clock.tsx и доступен на явно диагностическом /broken-clock. Он намеренно даёт разные server/client label и время во время render. Исправленный /clock начинает с одинакового null-состояния и нейтрального текста «Время появится после загрузки JavaScript.». useEffect после mount читает локальное время браузера и запускает интервал с очисткой. До загрузки JavaScript показан корректный placeholder, а не неточное текущее время. suppressHydrationWarning и отключение SSR не используются. Требование нулевых hydration warning проверяется на исправленном маршруте; отдельный исходный пример воспроизводит дефект.

## Запуск

Node.js 22.12+; проверено на Node.js 24.24.0 и npm 10.9.4. Одна установка зависимостей из корня `TechOrda`:

```bash
npm ci
```

Production, из папки этого задания; Next.js перед очисткой должен быть остановлен:

```bash
rm -rf .next
npm run build
npm run start
```

Базовый адрес: `http://127.0.0.1:5310`. Маршруты: `/clock`, `/broken-clock`. Dev: `npm run dev` из этой папки либо `npm run dev:10` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Воспроизведение

`/broken-clock` — исходный дефект с ожидаемой диагностикой React #418. `/clock` — исправленное решение. При прямом открытии исправленных часов проверены: обычная загрузка, блокировка JavaScript на 2000 мс и полностью отключённый JavaScript. В двух последних случаях сначала доступен нейтральный placeholder; после mount появляется браузерное время. У исправленного маршрута hydration warning нет.

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Преднамеренно ошибочный /broken-clock проверяется отдельно. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **68 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [Hydration mismatch](https://nextjs.org/docs/messages/react-hydration-error)
