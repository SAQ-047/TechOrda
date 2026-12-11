'use client';
import { useState } from 'react';

export default function FavoriteButton({ id, title }: { id: string; title: string }) {
  const [favorite, setFavorite] = useState(false);
  return (
    <button type="button" aria-pressed={favorite} aria-label={`Избранное: ${title}`} data-course-id={id} onClick={() => setFavorite(value => !value)}>
      {favorite ? 'Убрать из избранного' : 'В избранное'}
    </button>
  );
}
