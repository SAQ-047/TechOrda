import { useState } from 'react';
import { CourseForm } from './CourseForm';
import { firstCourse } from './data';
import type { Course } from './model';
export default function App() {
  const [course, setCourse] = useState<Course>(firstCourse);
  return <main>
    <h1>09. Типизированная форма редактирования</h1>
    <section aria-label="Сохранённая запись"><h2>Сохранённая запись</h2><p>{course.title}; мест: <output>{course.seats}</output></p><pre>{JSON.stringify(course, null, 2)}</pre></section>
    <CourseForm course={course} onSave={(values) => setCourse((current) => ({ ...current, ...values }))} />
  </main>;
}
