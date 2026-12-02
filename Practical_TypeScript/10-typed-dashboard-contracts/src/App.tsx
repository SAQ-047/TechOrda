import { useState } from 'react';
import valid from './courses.json';
import invalid from './invalid-courses.json';
import { parseCourses } from './validation';
import { Table, type Column } from './Table';
import { CourseForm } from './CourseForm';
import type { Course } from './model';
const fixtures: Record<string, unknown> = { valid, invalid, empty: [] };
export default function App() {
  const [fixture, setFixture] = useState('valid');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [edits, setEdits] = useState<Record<string, Course>>({});
  const parsed = parseCourses(fixtures[fixture]);
  const rows = parsed.ok ? parsed.data.map((course) => edits[course.id] ?? course) : [];
  const selected = rows.find((course) => course.id === selectedId);
  const columns: Column<Course>[] = [
    { id: 'title', title: 'Название', render: (course) => course.title },
    { id: 'seats', title: 'Места', render: (course) => course.seats },
    { id: 'edit', title: 'Действие', render: (course) => <button type="button" onClick={() => setSelectedId(course.id)}>Редактировать {course.id}</button> },
  ];
  return <main><h1>10. Контракты типизированного dashboard</h1>
    <label>Набор данных<select value={fixture} onChange={(event) => { setFixture(event.currentTarget.value); setSelectedId(null); setEdits({}); }}>
      <option value="valid">Корректные</option><option value="invalid">Повреждённые</option><option value="empty">Пустой массив</option>
    </select></label>
    {parsed.ok ? <Table caption="Проверенные курсы" rows={rows} getRowKey={(course) => course.id} columns={columns} /> : <p role="alert">Ошибка загрузки: {parsed.error.path}: {parsed.error.message}</p>}
    {selected && <CourseForm key={selected.id} course={selected} onSave={(values) => setEdits((current) => ({ ...current, [selected.id]: { ...selected, ...values } }))} />}
  </main>;
}
