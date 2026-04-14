import { CreateDomainEntityProps } from './base-create-domain-entity.props';
import { BaseDomainEntityProps } from './base-domain-entity.props';
import { convertPropsToObject } from '../../helpers/props-converter.helper';
import { GuardCheck } from '../../helpers';
import { IdValueObject } from '../value-object';

export abstract class DomainEntity<
  ID extends IdValueObject<unknown>,
  EntityProps
> {
  readonly props: EntityProps;
  private readonly _createdAt: Date;
  private readonly _deletedAt: Date | null;

  constructor({
    id,
    createdAt,
    updatedAt,
    deletedAt,
    props,
  }: CreateDomainEntityProps<ID, EntityProps>) {
    this.setId(id);
    this.validateProps(props);
    const now = new Date();
    this._createdAt = createdAt || now;
    this._updatedAt = updatedAt || now;
    this._deletedAt = deletedAt ?? null;
    this.props = props;
    this.validate();
  }

  /**
   * ID is set in the concrete types-entities implementation to support
   * different ID types depending on your needs.
   * For example it could be a UUID for aggregate-root root,
   * and shortid / nanoid for child responses.
   */
  protected abstract _id: ID;

  get id(): ID {
    return this._id;
  }

  private _updatedAt: Date;

  get updatedAt(): Date {
    return this._updatedAt;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get deletedAt(): Date | null {
    return this._deletedAt;
  }

  static isEntity(
    entity: unknown
  ): entity is DomainEntity<IdValueObject<unknown>, unknown> {
    return entity instanceof DomainEntity;
  }

  /**
   *  Checks if two responses are the same Entity by comparing ID field.
   * @param object Entity
   */
  public equals(object?: DomainEntity<ID, EntityProps>): boolean {
    if (object === null || object === undefined) {
      return false;
    }

    if (this === object) {
      return true;
    }

    if (!DomainEntity.isEntity(object)) {
      return false;
    }

    if (this.id === null || object.id === undefined) {
      return false;
    }

    return JSON.stringify(this.id) === JSON.stringify(object.id);
  }

  /**
   * Returns current **copy** of types-entities's props.
   * Modifying types-entities's state won't change previously created
   * copy returned by this method since it doesn't return a reference.
   * If a reference to a specific property-store is needed create a getter in parent class.
   *
   * @return {*}  {Props & EntityProps}
   * @memberof DomainEntity
   */
  public getPropsCopy(): EntityProps & BaseDomainEntityProps<ID> {
    const propsCopy = {
      id: this._id,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
      ...this.props,
    };
    return Object.freeze(propsCopy);
  }

  /**
   * Convert an Entity and all sub-responses/Value Objects it
   * contains to a plain object with primitive types. Can be
   * useful when logging an types-entities during testing/debugging
   */
  public toObject(): unknown {
    const plainProps = convertPropsToObject(this.props);

    const result = {
      id: this._id,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
      ...plainProps,
    };
    return Object.freeze(result);
  }

  /**
   * There are certain rules that always have to be true (invariants)
   * for each types-entities. Validate method is called every time before
   * saving an types-entities to the mikro-orm to make sure those rules are respected.
   */
  protected abstract validate(): void;

  private setId(id: ID): void {
    this._id = id;
  }

  private validateProps(props: EntityProps): void {
    const MAX_PROPS = 50;

    if (GuardCheck.isEmpty(props)) {
      throw new Error('Entity props should not be empty');
    }
    if (typeof props !== 'object') {
      throw new Error('Entity props should be an object');
    }
    if (Object.keys(props as any).length > MAX_PROPS) {
      throw new Error(
        `Entity props should not have more than ${MAX_PROPS} properties`
      );
    }
  }
}
