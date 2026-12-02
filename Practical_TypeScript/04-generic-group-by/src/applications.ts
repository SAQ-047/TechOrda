export interface Application { id: string; status: 'new' | 'approved' }
export const applications: Application[] = [
  { id: 'a1', status: 'new' },
  { id: 'a2', status: 'approved' },
  { id: 'a3', status: 'new' },
];
