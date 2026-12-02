import { useState } from 'react';
export interface Selection {
  selectedId: string | null;
  select: (id: string) => void;
  reset: () => void;
}
export function useSelection(): Selection {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return { selectedId, select: (id) => setSelectedId(id), reset: () => setSelectedId(null) };
}
