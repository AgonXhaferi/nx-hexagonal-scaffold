import { GuardZodSchemas } from './guard-zod-schemas/guard-zod.schemas';

export class GuardCheck {
  static isEmpty(value: unknown): boolean {
    if (typeof value === 'number' || typeof value === 'boolean') {
      return false;
    }
    if (typeof value === 'undefined' || value === null) {
      return true;
    }
    if (value instanceof Date) {
      return false;
    }
    if (value instanceof Object && !Object.keys(value).length) {
      return true;
    }
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return true;
      }
      if (value.every((item) => GuardCheck.isEmpty(item))) {
        return true;
      }
    }
    return value === '';
  }

  static lengthIsBetween(
    value: number | string | Array<unknown>,
    min: number,
    max: number,
  ): boolean {
    if (GuardCheck.isEmpty(value)) {
      throw new Error(
        'Cannot check length of a value. Provided value is empty',
      );
    }
    const valueLength =
      typeof value === 'number'
        ? Number(value).toString().length
        : value.length;
    return valueLength >= min && valueLength <= max;
  }

  static isUUID(value: string): boolean {
    return GuardZodSchemas.UUIDSchema.safeParse(value).success;
  }

  static isEmail(
    value: string,
  ): ReturnType<typeof GuardZodSchemas.emailSchema.safeParse> {
    return GuardZodSchemas.emailSchema.safeParse(value);
  }

  static isStrongPassword(
    password: string,
  ): ReturnType<typeof GuardZodSchemas.strongPasswordSchema.safeParse> {
    return GuardZodSchemas.strongPasswordSchema.safeParse(password);
  }
}
