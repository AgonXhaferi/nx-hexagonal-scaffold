export type Primitives = string | number | boolean;

export function isPrimitiveOrDate(value: unknown): value is Primitives | Date {
  return (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    value instanceof Date
  );
}
