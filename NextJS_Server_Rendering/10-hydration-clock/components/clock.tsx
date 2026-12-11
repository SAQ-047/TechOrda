'use client';
import { useEffect, useState } from 'react';

export default function Clock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString('ru-RU'));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return <p>{time === null ? 'Время появится после загрузки JavaScript.' : <>Время в браузере: <time>{time}</time></>}</p>;
}
