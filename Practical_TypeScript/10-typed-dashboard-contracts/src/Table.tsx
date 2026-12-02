import type { Key, ReactNode } from 'react';
export interface Column<T> { id: string; title: string; render: (row: T) => ReactNode }
interface Props<T> {
  rows: readonly T[];
  getRowKey: (row: T) => Key;
  columns: readonly Column<T>[];
  caption: string;
}
export function Table<T>({ rows, getRowKey, columns, caption }: Props<T>) {
  return <table><caption>{caption}</caption>
    <thead><tr>{columns.map((column) => <th key={column.id} scope="col">{column.title}</th>)}</tr></thead>
    <tbody>{rows.length === 0 ? <tr><td colSpan={columns.length}>Нет записей</td></tr> : rows.map((row) =>
      <tr key={getRowKey(row)}>{columns.map((column) => <td key={column.id}>{column.render(row)}</td>)}</tr>
    )}</tbody>
  </table>;
}
