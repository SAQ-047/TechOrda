import { Table, type Column } from '../src/Table';
import type { Course } from '../src/model';
function check(input: unknown, columns: Column<Course>[]): void {
  // @ts-expect-error Таблица требует проверенные строки Course[].
  <Table<Course> caption="Курсы" rows={input} columns={columns} getRowKey={(course) => course.id} />;
}
void check;
