'use client';
export function Clock() {
  const label = typeof window === 'undefined' ? 'Сервер' : 'Браузер';
  return <p>{label}: {new Date().toLocaleTimeString()}</p>;
}
