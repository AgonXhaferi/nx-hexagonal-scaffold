import { Primitives } from './primitives.type';

export type DomainPrimitive<T extends Primitives | Date> = {
  value: T;
};
