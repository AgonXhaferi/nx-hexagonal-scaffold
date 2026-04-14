/**
 * Shallowly converts an object's keys from snake_case → camelCase.
 */
export function camelcaseKeysSync<T>(obj: Record<string, unknown>): T {
  return Object.fromEntries(
    Object.entries(obj).map(([key, val]) => {
      const camel = key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
      return [camel, val];
    })
  ) as T;
}
