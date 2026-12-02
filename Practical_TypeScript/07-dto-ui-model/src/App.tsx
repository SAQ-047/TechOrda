import data from './dtos.json';
import invalid from './invalid-courses.json';
import { parseDTO, toModel } from './dto';
export default function App() {
  return <main><h1>07. DTO в модель интерфейса</h1>
    {data.map((raw, index) => {
      const input: unknown = raw;
      const dto = parseDTO(input);
      if (dto === null) return <p key={index} role="alert">Некорректный DTO</p>;
      const first = toModel(dto);
      const second = toModel(dto);
      return <section key={first.id}><h2>{first.title}</h2>
        <pre>{JSON.stringify({ dto, model: first }, null, 2)}</pre>
        <p>available: {String(first.available)}; повтор эквивалентен: {String(JSON.stringify(first) === JSON.stringify(second))}.</p>
      </section>;
    })}
    <p>Повреждённый fixture отклонён: {String(invalid.every((row) => parseDTO(row) === null))}.</p>
  </main>;
}
