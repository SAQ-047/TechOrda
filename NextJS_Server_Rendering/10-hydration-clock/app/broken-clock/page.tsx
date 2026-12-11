import { Clock } from '@/examples/broken-clock';

export default function BrokenExample() {
  return <><h1>Диагностический пример с ошибкой</h1><p>Этот отдельный маршрут намеренно воспроизводит исходный hydration-clock.</p><Clock /></>;
}
