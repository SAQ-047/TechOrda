import { toModel } from '../src/dto';
function check(value: unknown): void {
  // @ts-expect-error Конвертер принимает проверенный DTO, не unknown.
  toModel(value);
}
void check;
