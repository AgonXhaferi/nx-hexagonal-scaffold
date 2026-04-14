import { ValueObject } from '../value-object.base';
import { ValueObjectProps } from '../value-object.props';

export abstract class IdValueObject<ID> extends ValueObject<ID> {
  protected constructor(id: ValueObjectProps<ID>) {
    super(id);
  }
}
