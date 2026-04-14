import { ValueObjectProps } from './value-object.props';
import { convertPropsToObject } from '../../helpers/props-converter.helper';
import { GuardCheck } from '../../helpers';
import { DomainPrimitive } from './domain.primitive.type';
import { Primitives } from './primitives.type';

export abstract class ValueObject<T> {
  protected readonly props: ValueObjectProps<T>;

  constructor(props: ValueObjectProps<T>) {
    this.checkIfEmpty(props);
    this.validate(props);
    this.props = props;
  }

  static isValueObject(obj: unknown): obj is ValueObject<unknown> {
    return obj instanceof ValueObject;
  }

  /**
   *  Check if two Value Objects are equal. Checks structural equality.
   * @param vo ValueObjectBase
   */
  public equals(vo?: ValueObject<T>): boolean {
    if (vo === null || vo === undefined) {
      return false;
    }
    return JSON.stringify(this) === JSON.stringify(vo);
  }

  public notEquals(vo?: ValueObject<T>): boolean {
    return !this.equals(vo);
  }

  /**
   * Unpack a value object to get its raw properties
   */
  public toObject(): T {
    if (this.isDomainPrimitive(this.props)) {
      return this.props.value;
    }

    const propsCopy = convertPropsToObject(this.props);

    return Object.freeze(propsCopy);
  }

  getPropsCopy() {
    const propsCopy = {
      ...this.props,
    };
    return Object.freeze(propsCopy);
  }

  toString(): string {
    return JSON.stringify(this.props);
  }

  protected abstract validate(props: ValueObjectProps<T>): void;

  private checkIfEmpty(props: ValueObjectProps<T>): void {
    if (
      GuardCheck.isEmpty(props) ||
      (this.isDomainPrimitive(props) && GuardCheck.isEmpty(props.value))
    ) {
      throw new Error('Property cannot be empty');
    }
  }

  private isDomainPrimitive(
    obj: unknown
  ): obj is DomainPrimitive<T & (Primitives | Date)> {
    return !!Object.prototype.hasOwnProperty.call(obj, 'value');
  }
}
