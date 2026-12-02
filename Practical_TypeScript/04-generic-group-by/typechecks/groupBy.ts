import { groupBy } from '../src/groupBy';
import { courses } from '../src/data';
import { applications } from '../src/applications';
const courseGroups = groupBy(courses, (course) => course.category);
const applicationGroups = groupBy(applications, (application) => application.status);
const title: string | undefined = courseGroups.frontend?.[0]?.title;
const status: string | undefined = applicationGroups.new?.[0]?.status;
void title; void status;
// @ts-expect-error Элемент группы курсов не является заявкой.
courseGroups.frontend?.[0]?.status;
// @ts-expect-error Ключ группировки должен быть строкой.
groupBy(courses, (course) => course.seats);
