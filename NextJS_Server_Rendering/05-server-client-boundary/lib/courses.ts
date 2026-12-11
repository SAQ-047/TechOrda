import 'server-only';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { connection } from 'next/server';
import courses from '@/data/courses.json';

export function findCourse(id: string) {
  return courses.find(course => course.id === id);
}

export async function loadCourse(id: string) {
  await connection();
  await setTimeout(800);
  if (existsSync(path.join(process.cwd(), '.lab-error'))) {
    throw new Error('Artificial course loader failure');
  }
  return findCourse(id);
}
