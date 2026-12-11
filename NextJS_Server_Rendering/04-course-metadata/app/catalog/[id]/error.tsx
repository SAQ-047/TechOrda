'use client';

export default function ErrorBoundary({ retry }: { retry: () => void }) {
  return (
    <section role="alert">
      <h2>Не удалось загрузить данные</h2>
      <p>Проверьте источник данных и повторите попытку.</p>
      <button type="button" onClick={() => retry()}>Повторить</button>
    </section>
  );
}
