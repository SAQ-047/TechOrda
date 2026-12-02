export function groupBy<T>(items: readonly T[], getKey: (item: T) => string): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const key = getKey(item);
    const group = Object.hasOwn(groups, key) ? groups[key] : undefined;
    if (group === undefined) Object.defineProperty(groups, key, { value: [item], enumerable: true, writable: true, configurable: true });
    else group.push(item);
  }
  return groups;
}
