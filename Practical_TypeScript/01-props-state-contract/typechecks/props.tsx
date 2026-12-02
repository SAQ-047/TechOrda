import { CourseCard } from '../src/CourseCard';
import { firstCourse } from '../src/data';
const course = firstCourse();
const onSelect = (id: string): void => { void id; };
<CourseCard course={course} selectedId={null} onSelect={onSelect} />;
// @ts-expect-error selectedId допускает строку или null, но не число.
<CourseCard course={course} selectedId={42} onSelect={onSelect} />;
// @ts-expect-error callback получает строковый id.
<CourseCard course={course} selectedId={null} onSelect={(id: number) => { void id; }} />;
