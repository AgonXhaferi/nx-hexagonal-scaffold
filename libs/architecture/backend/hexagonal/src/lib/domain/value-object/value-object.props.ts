import { Primitives } from './primitives.type';
import { DomainPrimitive } from './domain.primitive.type';

export type ValueObjectProps<T> = T extends Primitives | Date
  ? DomainPrimitive<T>
  : T;
