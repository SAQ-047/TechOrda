import { courses } from './data';
import { applications } from './applications';
import { groupBy } from './groupBy';
export default function App() {
  return <main><h1>04. Generic-функция группировки</h1>
    <h2>Курсы по category</h2><pre aria-label="Группы курсов">{JSON.stringify(groupBy(courses, (course) => course.category), null, 2)}</pre>
    <h2>Заявки по status</h2><pre aria-label="Группы заявок">{JSON.stringify(groupBy(applications, (application) => application.status), null, 2)}</pre>
    <h2>Пустой массив</h2><pre aria-label="Пустые группы">{JSON.stringify(groupBy([], () => 'empty'))}</pre>
  </main>;
}
