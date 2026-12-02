import { useState } from 'react';
import { Table, type Column } from './Table';
import type { Course } from './model';
import { courses } from './data';
import { applications, type Application } from './applications';
const courseColumns: Column<Course>[] = [
  { id: 'id', title: 'ID', render: (row) => row.id },
  { id: 'title', title: 'Название', render: (row) => row.title },
  { id: 'seats', title: 'Места', render: (row) => row.seats },
];
const applicationColumns: Column<Application>[] = [
  { id: 'id', title: 'ID', render: (row) => row.id },
  { id: 'status', title: 'Статус', render: (row) => row.status },
];
export default function App() {
  const [reversed, setReversed] = useState(false);
  return <main><h1>05. Generic-таблица с ключом строки</h1>
    <button type="button" onClick={() => setReversed((value) => !value)}>Переставить строки</button>
    <Table caption="Курсы" rows={reversed ? [...courses].reverse() : courses} getRowKey={(row) => row.id} columns={courseColumns} />
    <Table caption="Заявки" rows={reversed ? [...applications].reverse() : applications} getRowKey={(row) => row.id} columns={applicationColumns} />
    <Table<Course> caption="Пустой набор" rows={[]} getRowKey={(row) => row.id} columns={courseColumns} />
  </main>;
}
