import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { Course } from './model';
export type EditValues = Pick<Course, 'title' | 'seats'>;
type Draft = { title: string; seats: string };
type Errors = Partial<Record<keyof Draft, string>>;
interface Props { course: Course; onSave: (values: EditValues) => void }
export function CourseForm({ course, onSave }: Props) {
  const initial = (): Draft => ({ title: course.title, seats: String(course.seats) });
  const [draft, setDraft] = useState<Draft>(initial);
  const [errors, setErrors] = useState<Errors>({});
  function change(event: ChangeEvent<HTMLInputElement>): void {
    const { name, value } = event.currentTarget;
    if (name === 'title') setDraft((current) => ({ ...current, title: value }));
    if (name === 'seats') setDraft((current) => ({ ...current, seats: value }));
  }
  function submit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const title = draft.title.trim();
    const seatsText = draft.seats.trim();
    const seats = seatsText === '' ? NaN : Number(seatsText);
    const next: Errors = {};
    if (title.length < 1 || title.length > 80) next.title = 'Название должно содержать 1–80 символов после trim.';
    if (seatsText === '' || !Number.isInteger(seats) || seats < 0) next.seats = 'Введите целое число от 0; пустая строка недопустима.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave({ title, seats });
    setDraft({ title, seats: String(seats) });
  }
  function cancel(): void { setDraft(initial()); setErrors({}); }
  return <form onSubmit={submit} noValidate>
    <label>Название<input name="title" value={draft.title} onChange={change} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? 'title-error' : undefined} /></label>
    {errors.title && <p id="title-error" role="alert">{errors.title}</p>}
    <label>Места<input name="seats" type="text" inputMode="decimal" value={draft.seats} onChange={change} aria-invalid={Boolean(errors.seats)} aria-describedby={errors.seats ? 'seats-error' : undefined} /></label>
    {errors.seats && <p id="seats-error" role="alert">{errors.seats}</p>}
    <button type="submit">Сохранить</button>
    <button type="button" onClick={cancel}>Отмена</button>
  </form>;
}
