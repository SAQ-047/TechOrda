import 'server-only';
import { getJson } from './api';
import { parseCourse, parseCourses } from './validation';

export async function loadPage(strategy: string, fail: string | undefined) {
  const began = performance.now();
  const run = crypto.randomUUID().slice(0, 8);
  const events: { source: string; event: string; ms: number }[] = [];
  function log(source: string, event: string) {
    const ms = Math.round(performance.now() - began);
    events.push({ source, event, ms });
    console.log(`[${run} ${strategy}] ${source} ${event} +${ms}ms`);
  }
  async function request<T>(source: string, route: string, parse: (value: unknown) => T): Promise<T> {
    log(source, 'start');
    try {
      const value = parse(await getJson(`${route}?delay=700${fail === source ? '&mode=error' : ''}`));
      log(source, 'end');
      return value;
    } catch (error) {
      log(source, 'error');
      throw error;
    }
  }
  const list = () => request('list', '/courses', parseCourses);
  const card = () => request('card', '/courses/react', parseCourse);
  const [courses, featured] = strategy === 'sequential'
    ? [await list(), await card()]
    : await Promise.all([list(), card()]);
  return { courses, featured, events, elapsed: Math.round(performance.now() - began) };
}
