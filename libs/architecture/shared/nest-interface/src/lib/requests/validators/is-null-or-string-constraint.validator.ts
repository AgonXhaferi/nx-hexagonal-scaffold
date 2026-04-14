import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'isNullOrString', async: false })
export class IsNullOrStringConstraint implements ValidatorConstraintInterface {
  validate(value: any): boolean {
    return value === null || typeof value === 'string';
  }

  defaultMessage(): string {
    return 'Value must be either null or a string';
  }
}
