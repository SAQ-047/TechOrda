export type Query = Record<string, string | string[] | undefined>;

export function queryWithoutCategory(params: Query): [string, string][] {
  return Object.entries(params).flatMap(([name, value]) => {
    if (name === 'category' || value === undefined) return [];
    return (Array.isArray(value) ? value : [value]).map((item): [string, string] => [name, item]);
  });
}

export function categoryHref(params: Query, category: string) {
  const query = new URLSearchParams(queryWithoutCategory(params));
  query.set('category', category);
  return `/catalog?${query}`;
}

export function safeReturnTo(value: unknown): string {
  const fallback = '/catalog';
  if (typeof value !== 'string' || !value.startsWith('/')) return fallback;
  if (value.includes('//') || value.includes('\\') || /[\x00-\x20\x7f]/.test(value)) return fallback;
  if (/%(?:2f|5c|25|0[0-9a-f]|1[0-9a-f]|7f)/i.test(value)) return fallback;
  try {
    const target = new URL(value, 'https://local.invalid');
    if (target.origin !== 'https://local.invalid' || target.pathname === '/courses') return fallback;
    return target.pathname + target.search + target.hash;
  } catch {
    return fallback;
  }
}
