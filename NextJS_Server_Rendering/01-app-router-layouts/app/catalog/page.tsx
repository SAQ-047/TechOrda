import courses from '@/data/courses.json';
export default function Catalog() {
  return (
    <ul>
      {courses.map(course => <li key={course.id}>{course.title} — мест: {course.seats}</li>)}
    </ul>
  );
}
