import type { Course } from '../src/model';
function check(input: unknown): void {
  // @ts-expect-error unknown нельзя назначить Course[] без проверки.
  const courses: Course[] = input;
  void courses;
}
void check;
