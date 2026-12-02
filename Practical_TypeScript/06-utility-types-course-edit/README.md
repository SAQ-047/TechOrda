# 06. Utility types и разрешённое изменение

[Папка решения на GitHub](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/06-utility-types-course-edit) · [Код для LMS](LMS.md) · [Проверяемый коммит](https://github.com/SAQ-047/TechOrda/commit/7df3c409f798553df7fe3c9fd22f675747c676f8)

CoursePreview = Pick<Course, id/title/seats>, CourseEdit = Partial<Pick<Course, title/seats>>. applyEdit принимает Readonly<Course>, возвращает новый объект и явно выбирает только title/seats. ?? сохраняет допустимый 0. Дополнительное ограничение generic-параметра запрещает лишние поля даже у заранее созданной переменной. Readonly не служит оправданием мутации входа.

## Запуск

Из `Practical_TypeScript`:

```bash
npm --prefix .. ci
npm run dev:06
```

[Локальное приложение](http://127.0.0.1:5206/)

Из корня `TechOrda`:

```bash
npm run typecheck --workspace=techorda-ts-06-utility-types-course-edit
npm run build --workspace=techorda-ts-06-utility-types-course-edit
```

`typecheck` выполняет `tsc --noEmit -p tsconfig.json`. Для preview из папки курса: `npm run preview:06` (порт 4206). Общие зависимости и lockfile находятся в `TechOrda`. Данные вымышленные и локальные.

## Самопроверка

Проверено 2 декабря 2026 года: `tsc --noEmit`, production-сборка и браузерные сценарии dev с StrictMode / production — PASS. Ошибок JavaScript и загрузки ресурсов нет; ширина 320 px проверена.

Замороженный исходный объект не меняется; seats: 0 сохраняется. Пустой edit также возвращает новый объект. id/version сохраняются даже при runtime-вызове из JavaScript с лишними полями. Компилятор отклоняет id, version, лишнее поле у переменной и запись в Readonly.

Ожидаемые ошибки находятся в `typechecks`, входят в tsconfig и не импортируются приложением. Для этого шага проверено директив: 4; каждая удалялась отдельно и открывала реальную ошибку компилятора. Для шагов без директив значение 0 означает отсутствие отрицательных примеров.

Собственный HTML/CSS/JS/TS/TSX/MJS: **92 непустых строк**, включая compile-time примеры и конфигурацию Vite; пустые строки, отдельные комментарии, JSON и зависимости не учитываются. Объём позволяет отправить код прямо в LMS без обязательной публикации GitHub Pages.

## Версии

TypeScript 7.0.2, React / React DOM 19.3.1, @types/react 19.3.3, @types/react-dom 19.3.0, Vite 8.3.6, @vitejs/plugin-react 6.3.0. Node.js 20.20.2, npm 10.9.4. [Общие версии](../../package.json) · [Lockfile](../../package-lock.json)
