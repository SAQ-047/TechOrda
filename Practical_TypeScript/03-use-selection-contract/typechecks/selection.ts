import type { Selection } from '../src/useSelection';
function check(selection: Selection): void {
  selection.select('react');
  selection.reset();
  const id: string | null = selection.selectedId;
  void id;
  // @ts-expect-error select принимает строковый id.
  selection.select(123);
}
void check;
