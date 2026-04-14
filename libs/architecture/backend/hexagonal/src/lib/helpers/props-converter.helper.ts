import { DomainEntity } from '../domain/domain-entity/domain-entity.base';
import { IdValueObject } from '../domain/value-object';
import { ValueObject } from '../domain/value-object/value-object.base';

function isEntity(
  obj: unknown
): obj is DomainEntity<IdValueObject<unknown>, unknown> {
  /**
   * 'instanceof Entity' causes error here for some reason.
   * Probably creates some circular dependency. This is a workaround
   * until I find a solution :)
   */
  return (
    Object.prototype.hasOwnProperty.call(obj, 'toObject') &&
    Object.prototype.hasOwnProperty.call(obj, 'id') &&
    ValueObject.isValueObject(
      (obj as DomainEntity<IdValueObject<unknown>, unknown>).id
    )
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function convertToPlainObject(item: any): any {
  if (ValueObject.isValueObject(item)) {
    return item.toObject();
  }
  if (isEntity(item)) {
    return item.toObject();
  }
  return item;
}

/**
 * Converts Entity/Value Objects props to a plain object.
 * Useful for testing and debugging.
 * @param props
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function convertPropsToObject(props: any): any {
  const propsCopy = { ...props };

  // eslint-disable-next-line guard-for-in
  for (const prop in propsCopy) {
    if (Array.isArray(propsCopy[prop])) {
      propsCopy[prop] = (propsCopy[prop] as Array<unknown>).map((item) => {
        return convertToPlainObject(item);
      });
    }
    propsCopy[prop] = convertToPlainObject(propsCopy[prop]);
  }

  return propsCopy;
}
