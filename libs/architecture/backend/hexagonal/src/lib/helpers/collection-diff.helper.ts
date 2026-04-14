/**
 * A generic diff result.
 */
export interface CollectionDiff<T> {
  inserted: T[];
  deleted: T[];
  updated: T[];
}

/**
 * Compares two collections of items (with an 'id' property) and returns
 * which items were inserted, deleted, or updated.
 *
 * For updated items, this example uses a simple deep equality check.
 * In a real application, you might want to have an "equals" method on your entities.
 */
export function diffCollections<T extends { id: string }>(
  oldItems: T[],
  newItems: T[]
): CollectionDiff<T> {
  const oldMap = new Map(oldItems.map((item) => [item.id, item]));
  const newMap = new Map(newItems.map((item) => [item.id, item]));

  const inserted: T[] = [];
  const deleted: T[] = [];
  const updated: T[] = [];

  // Check for inserted and updated items.
  for (const [id, newItem] of newMap.entries()) {
    if (!oldMap.has(id)) {
      inserted.push(newItem);
    } else {
      const oldItem = oldMap.get(id)!;
      // A simple deep equality check (for more complex objects, consider a custom equals)
      if (JSON.stringify(oldItem) !== JSON.stringify(newItem)) {
        updated.push(newItem);
      }
    }
  }

  // Check for deleted items.
  for (const [id, oldItem] of oldMap.entries()) {
    if (!newMap.has(id)) {
      deleted.push(oldItem);
    }
  }

  return { inserted, deleted, updated };
}
