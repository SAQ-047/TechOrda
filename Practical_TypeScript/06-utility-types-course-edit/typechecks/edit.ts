import { applyEdit, type CourseEdit } from '../src/applyEdit';
import { firstCourse } from '../src/data';
import type { Course } from '../src/model';
const source: Readonly<Course> = firstCourse();
applyEdit(source, {});
applyEdit(source, { seats: 0 });
// @ts-expect-error id не входит в разрешённое изменение.
const badId: CourseEdit = { id: 'other' };
// @ts-expect-error version не входит в разрешённое изменение.
applyEdit(source, { version: 2 });
const wider = { title: 'Название', id: 'other' };
// @ts-expect-error Запрещены лишние поля и у переменной.
applyEdit(source, wider);
// @ts-expect-error Readonly не позволяет мутировать исходный объект.
source.seats = 0;
void badId;
