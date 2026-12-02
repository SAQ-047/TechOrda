import data from './courses.json';
import { isCategory, type Course } from './model';
export const courses: Course[] = data.map((row) => {
  if (!isCategory(row.category)) throw new Error('Неизвестная категория');
  return { ...row, category: row.category };
});
export function firstCourse(): Course {
  const course = courses[0];
  if (course === undefined) throw new Error('Каталог пуст');
  return course;
}
