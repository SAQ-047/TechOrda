import { firstCourse } from './data';
import { applyEdit, type CoursePreview } from './applyEdit';
export default function App() {
  const original = firstCourse();
  const updated = applyEdit(original, { title: 'Новая программа', seats: 0 });
  const preview: CoursePreview = { id: updated.id, title: updated.title, seats: updated.seats };
  return <main><h1>06. Utility types и разрешённое изменение</h1>
    <h2>Исходная запись</h2><pre aria-label="Исходный курс">{JSON.stringify(original, null, 2)}</pre>
    <h2>Новая запись</h2><pre aria-label="Обновлённый курс">{JSON.stringify(updated, null, 2)}</pre>
    <h2>Preview</h2><pre>{JSON.stringify(preview, null, 2)}</pre>
  </main>;
}
