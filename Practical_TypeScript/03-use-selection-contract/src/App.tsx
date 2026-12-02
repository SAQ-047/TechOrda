import { courses } from './data';
import { useSelection, type Selection } from './useSelection';
function Cards({ selection }: { selection: Selection }) {
  return <section aria-label="Карточки"><h2>Карточки</h2>{courses.map((course) => <button key={course.id} type="button" aria-pressed={selection.selectedId === course.id} onClick={() => selection.select(course.id)}>{course.title}</button>)}</section>;
}
function Dropdown({ selection }: { selection: Selection }) {
  return <section><label>Тот же выбор в select<select value={selection.selectedId ?? ''} onChange={(event) => event.currentTarget.value === '' ? selection.reset() : selection.select(event.currentTarget.value)}>
    <option value="">Курс не выбран</option>{courses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}
  </select></label></section>;
}
export default function App() {
  const selection = useSelection();
  return <main><h1>03. Тип результата custom hook</h1>
    <Cards selection={selection} /><Dropdown selection={selection} />
    <p role="status">{selection.selectedId === null ? 'Курс не выбран.' : `Выбран id: ${selection.selectedId}`}</p>
    <button type="button" onClick={selection.reset}>Сбросить выбор</button>
  </main>;
}
