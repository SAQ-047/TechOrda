import Link from 'next/link';

export default function NotFound() {
  return <section><h2>Курс не найден</h2><Link href="/catalog">Вернуться в каталог</Link></section>;
}
