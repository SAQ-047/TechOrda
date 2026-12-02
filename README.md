# TechOrda

Учебные работы по курсам TechOrda. Проверяемые шаги сохраняются отдельными коммитами.

- [Практический TypeScript](Practical_TypeScript/README.md) — типы, формы, generics и проверка внешних данных.
- [Продвинутый React](Advanced_React/README.md) — отдельные приложения заданий с общими зависимостями npm workspaces.

```bash
npm ci
cd Advanced_React
npm run dev:01
```

Команды остальных заданий, объяснения и материалы для LMS находятся в README соответствующего курса.

## Папки заданий по TypeScript

- [01. Props и состояние карточки](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/01-props-state-contract)
- [02. События и значения формы](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/02-typed-form-events)
- [03. Тип результата custom hook](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/03-use-selection-contract)
- [04. Generic-функция группировки](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/04-generic-group-by)
- [05. Generic-таблица с ключом строки](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/05-generic-table-row-keys)
- [06. Utility types и разрешённое изменение](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/06-utility-types-course-edit)
- [07. DTO в модель интерфейса](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/07-dto-ui-model)
- [08. Runtime-проверка внешних данных](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/08-validate-unknown-courses)
- [09. Типизированная форма редактирования](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/09-typed-course-edit-form)
- [10. Контракты типизированного dashboard](https://github.com/SAQ-047/TechOrda/tree/main/Practical_TypeScript/10-typed-dashboard-contracts)

## Папки заданий по React

- [01. Render и commit на счётчике](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/01-render-commit-counter)
- [02. Чистота render и выбор курса](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/02-pure-render-course-selection)
- [03. Приоритет ввода через useTransition](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/03-use-transition-input-priority)
- [04. Отложенное значение и старый результат](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/04-use-deferred-value-stale-results)
- [05. Карточка через композицию](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/05-course-card-composition)
- [06. Управляемый и неуправляемый фильтр](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/06-controlled-uncontrolled-filters)
- [07. Контейнер каталога и представление](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/07-course-catalog-container)
- [08. Подъём состояния двух фильтров](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/08-lifted-course-filters)
- [09. Цена useMemo](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/09-use-memo-sort)
- [10. Стабильный callback и memo](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/10-stable-callback-memo)
- [11. Custom hook избранных курсов](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/11-use-favorites)
- [12. Review состояния небольшого dashboard](https://github.com/SAQ-047/TechOrda/tree/main/Advanced_React/12-dashboard-state-review)

## Общие зависимости

Один `node_modules` и `package-lock.json` находятся в корне `TechOrda`. Установка: `npm ci` из корня или `npm --prefix .. ci` из папки курса. Команды `npm run dev:NN` выполняются из соответствующего курса. `npm run build` в корне собирает все задания обоих курсов; `npm run typecheck` проверяет TypeScript.
