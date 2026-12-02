import type { Column } from '../src/Table';
import type { Course } from '../src/model';
import type { Application } from '../src/applications';
const valid: Column<Course> = { id: 'title', title: 'Название', render: (row) => row.title };
void valid;
// @ts-expect-error В render строки Course нет status.
const invalidCourse: Column<Course> = { id: 'status', title: 'Статус', render: (row) => row.status };
// @ts-expect-error В render строки заявки нет title.
const invalidApplication: Column<Application> = { id: 'title', title: 'Название', render: (row) => row.title };
void invalidCourse; void invalidApplication;
