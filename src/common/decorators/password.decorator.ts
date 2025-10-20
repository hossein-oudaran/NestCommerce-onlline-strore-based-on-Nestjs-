import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from "class-validator";
import { AuthMessages } from "../enum/messages.enum";

export function ConfirmedPassword(
  property: string,
  validationOption?: ValidationOptions
) {
  return (object: any, propertyName: string) => {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOption,
      constraints: [property],
      validator: ConfirmedPasswordConstraints,
    });
  };
}

@ValidatorConstraint({
  name: "ConfirmedPassword",
  async: false,
})
export class ConfirmedPasswordConstraints
  implements ValidatorConstraintInterface
{
  validate(value: any, args: ValidationArguments) {
    const { object, constraints } = args;
    const [property] = constraints;
    const relatedValue = object[property];
    return value === relatedValue;
  }
  defaultMessage(validationArguments?: ValidationArguments): string {
    return AuthMessages.DoesNotMatchPassword;
  }
}
