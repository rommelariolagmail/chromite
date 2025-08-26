import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import gql from 'graphql-tag';
import { UpdateWalletCommand } from '../commands/update.wallet.command';

const UPDATE_WALLET = gql`
  mutation UpdateWallet(
    $id: ID!
    $isDeleted: Boolean
    $isLocked: Boolean
  ) {
    updateWallet(
      input: {
        id: $id
        isDeleted: $isDeleted
        isLocked: $isLocked
      }
    ) {
      id
      isDeleted
      isLocked
    }
  }
`;

@Injectable({ providedIn: 'root' })
export class UpdateWalletHandler {
  constructor(private readonly apollo: Apollo) { }

  handle(command: UpdateWalletCommand) {
    return this.apollo.mutate({
      mutation: UPDATE_WALLET,
      variables: command,
    });
  }
}
