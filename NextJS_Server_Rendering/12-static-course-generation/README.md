# 12. Статические карточки курсов

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/NextJS_Server_Rendering/12-static-course-generation) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/b92ba924960a7b65512a1cc97ac7a90ab86ff5a9)

generateStaticParams возвращает четыре id из локального courses.json. dynamic: force-static, dynamicParams: false и revalidate: false совместимы с выключенными Cache Components. Карточки создаются при build. Изменение только исходного JSON не меняет уже собранную карточку; нужна новая сборка и запуск её результата. Выбранная политика неизвестного id — 404 для пути, не сгенерированного при build. Страницы не используют auth, cookies или backend. После эксперимента исходный fixture восстановлен и финальная сборка повторена, чтобы checkout оставался воспроизводимым.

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

Базовый адрес: `http://127.0.0.1:5312`. Маршруты: `/catalog`. Dev: `npm run dev` из этой папки либо `npm run dev:12` из папки курса. Типы: `npm run typecheck` (`next typegen && tsc --noEmit`). Проверка кэша выполняется через production start.

## Эксперимент с fixture

1. Выполнить build/start и открыть `/catalog/react`.
2. Изменить только title React в `data/courses.json`, не пересобирая приложение, и запросить карточку снова.
3. Остановить Next.js, выполнить новый build/start и запросить тот же URL.

| Этап | Источник | Название | Кэш страницы |
| --- | --- | --- | --- |
| Исходная сборка | /catalog/react | React-интерфейсы | HIT |
| Fixture изменён, rebuild ещё не выполнен | /catalog/react | React-интерфейсы | HIT |
| После rebuild | /catalog/react | React — новый статический снимок 12 | HIT |
| Итоговый восстановленный fixture и build | /catalog/react | React-интерфейсы | HIT |

Неизвестный `/catalog/not-generated` проверен прямым HTTP-запросом: **404**. Новые id также требуют изменения fixture и новой сборки. [Build с изменённым fixture](evidence/production-build-changed-fixture.txt) · [Финальный build с восстановленным fixture](evidence/production-build-restored-fixture.txt).

## Самопроверка

11 декабря 2026 года: типы, production build и проверка через next start — **PASS**. Проверены прямой вход, клиентская навигация, один общий header, ширина 320 px и отсутствие hydration mismatch у рабочих маршрутов. Браузер не запрашивает backend напрямую.

[Build](evidence/production-build.txt) · [Server log](evidence/production-server.txt) · [Наблюдения и результаты](evidence/verification.json)

Собственный HTML/CSS/JS/TS/TSX/MJS: **64 непустых строк**, включая конфигурацию и диагностический компонент, если он есть. Не учитываются пустые строки, отдельные комментарии, готовые JSON fixtures, неизменённый стенд, зависимости и build. Для каждого решения приложен полный код; публичный серверный деплой по условию необязателен.

## Версии и документация

Next.js **16.5.1**, Cache Components **выключены** (`cacheComponents: false`), React/React DOM 19.3.1, TypeScript 7.0.2; стенд ws 8.18.3 из условия. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json) · [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)
