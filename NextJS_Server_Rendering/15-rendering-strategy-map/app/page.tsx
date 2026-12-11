import Link from 'next/link';

const rows = [
  ['/reference', 'Локальный courses.json', 'Допустимо до изменения справки', 'Во время build', 'Изменить fixture и выполнить build'],
  ['/catalog', 'GET /courses', 'Краткое устаревание допустимо', 'Build и запросы после 10 секунд', 'Следующий запрос запускает ISR; затем свежий результат'],
  ['/live-catalog', 'GET /courses', 'Общий старый снимок недопустим', 'Каждый HTTP-запрос', 'Новый запрос без общего кэша'],
];

export default function StrategyMap() {
  return (
    <>
      <h1>Карта стратегий рендеринга</h1>
      <div className="table-wrap"><table>
        <thead><tr>{['Маршрут', 'Источник', 'Устаревание', 'Когда читаем', 'Обновление'].map(title => <th key={title} scope="col">{title}</th>)}</tr></thead>
        <tbody>{rows.map(([route, ...cells]) => <tr key={route}><th scope="row"><Link prefetch={false} href={route || '/'}>{route}</Link></th>{cells.map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
      </table></div>
    </>
  );
}
