import { Injectable, inject } from "@angular/core";
import { MediatorService } from "../../services/mediator.service";
import { LoginQuery } from "../../queries/login.query";

@Injectable()
export class LoginUserHandler {
  private readonly mediator = inject(MediatorService);

  // need to confirm with BE if this is correct
  loginUser(query: LoginQuery) {
    const gqlMutation = `
    mutation LoginUser(
      $email: String!,
      $password: String!
    ) {
        loginUser(input: {
          email: $email,
          password: $password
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