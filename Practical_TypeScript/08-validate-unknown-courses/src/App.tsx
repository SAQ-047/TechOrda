import { useState } from 'react';
import valid from './courses.json';
import invalid from './invalid-courses.json';
import { parseCourses } from './validation';
const fixtures: Record<string, unknown> = { valid, invalid, empty: [] };
export default function App() {
  const [fixture, setFixture] = useState('valid');
  const result = parseCourses(fixtures[fixture]);
  return <main><h1>08. Runtime-проверка внешних данных</h1>
    <label>Набор данных<select value={fixture} onChange={(event) => setFixture(event.currentTarget.value)}>
      <option value="valid">Корректные</option><option value="invalid">Повреждённые</option><option value="empty">Пустой массив</option>
    </select></label>
    {result.ok ? <><p>Проверено курсов: {result.data.length}.</p><ul>{result.data.map((course) => <li key={course.id}>{course.title}; мест: {course.seats}</li>)}</ul></> :
      <p role="alert">{result.error.path}: {result.error.message}</p>}
  </main>;
}
