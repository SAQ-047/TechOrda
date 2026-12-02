# Практический TypeScript · TechOrda

Задания самостоятельные, зависимости общие для всего репозитория в `TechOrda/node_modules`.

```bash
npm --prefix .. ci
npm run dev:01
```

Команды выполняются из `Practical_TypeScript`. `npm run typecheck` запускает `tsc --noEmit` для всех шагов; `npm run build` проверяет типы и собирает все десять приложений.

| Задание | Папка решения | Запуск | Адрес |
| --- | --- | --- | --- |
| 01. Props и состояние карточки | [01-props-state-contract](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/01-props-state-contract) | `npm run dev:01` | http://127.0.0.1:5201/ |
| 02. События и значения формы | [02-typed-form-events](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/02-typed-form-events) | `npm run dev:02` | http://127.0.0.1:5202/ |
| 03. Тип результата custom hook | [03-use-selection-contract](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/03-use-selection-contract) | `npm run dev:03` | http://127.0.0.1:5203/ |
| 04. Generic-функция группировки | [04-generic-group-by](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/04-generic-group-by) | `npm run dev:04` | http://127.0.0.1:5204/ |
| 05. Generic-таблица с ключом строки | [05-generic-table-row-keys](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/05-generic-table-row-keys) | `npm run dev:05` | http://127.0.0.1:5205/ |
| 06. Utility types и разрешённое изменение | [06-utility-types-course-edit](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/06-utility-types-course-edit) | `npm run dev:06` | http://127.0.0.1:5206/ |
| 07. DTO в модель интерфейса | [07-dto-ui-model](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/07-dto-ui-model) | `npm run dev:07` | http://127.0.0.1:5207/ |
| 08. Runtime-проверка внешних данных | [08-validate-unknown-courses](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/08-validate-unknown-courses) | `npm run dev:08` | http://127.0.0.1:5208/ |
| 09. Типизированная форма редактирования | [09-typed-course-edit-form](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/09-typed-course-edit-form) | `npm run dev:09` | http://127.0.0.1:5209/ |
| 10. Контракты типизированного dashboard | [10-typed-dashboard-contracts](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/10-typed-dashboard-contracts) | `npm run dev:10` | http://127.0.0.1:5210/ |

Отрицательные примеры находятся в `typechecks` и входят в tsconfig, но не импортируются приложением. Пустые/повреждённые данные — локальные fixtures; сетевых API нет.

## Проверка курса

2 декабря 2026 года: TypeScript 7.0.2, строгий `tsc --noEmit` для всех десяти шагов, production-сборки, 20 браузерных сценариев (dev/production) и 15 индивидуальных проверок отрицательных примеров — PASS. Все приложения содержат менее 250 непустых строк собственного кода. Compile-time примеры не включены в runtime-бандлы.
