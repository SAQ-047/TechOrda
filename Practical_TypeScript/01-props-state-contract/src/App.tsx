import { useState } from 'react';
import { CourseCard } from './CourseCard';
import { courses } from './data';
export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return <main>
    <h1>01. Props и состояние карточки</h1>
    <p role="status">{selectedId === null ? 'Курс не выбран.' : `Выбран id: ${selectedId}`}</p>
    {courses.map((course) => <CourseCard key={course.id} course={course} selectedId={selectedId} onSelect={setSelectedId} />)}
    <button type="button" onClick={() => setSelectedId(null)}>Сбросить выбор</button>
  </main>;
}
