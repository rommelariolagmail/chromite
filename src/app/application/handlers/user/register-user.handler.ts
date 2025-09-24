import { inject, Injectable } from "@angular/core";
import { MediatorService } from "../../services/mediator.service";
import { RegisterQuery } from "../../queries/register.query";

@Injectable()
export class RegisterUserHandler {
  private readonly mediator = inject(MediatorService);

  // need to confirm with BE if this is correct
  registerUser(query: RegisterQuery) {
    const gqlMutation = `
    mutation RegisterUser(
      $email: String!,
      $password: String!,
      $firstName: String!,
      $lastName: String!,
      $phoneNumber: String!,
      $country: String!
    ) {
        registerUser(input: {
          email: $email,
          password: $password,
          firstName: $firstName,
          lastName: $lastName,
          phoneNumber: $phoneNumber,
          country: $country
        }) {
          data {
            id
            email
            firstName
            lastName
            phoneNumber
            country
          }
        }
      }`;
    return this.mediator.sendCommand(gqlMutation, query);
  }
}