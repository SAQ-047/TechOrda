import type { EditValues } from '../src/CourseForm';
const valid: EditValues = { title: 'Новый курс', seats: 0 };
void valid;
// @ts-expect-error Модель хранит число, а не строку из input.
const invalid: EditValues = { title: 'Новый курс', seats: '0' };
void invalid;
