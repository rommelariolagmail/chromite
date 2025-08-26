import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import gql from 'graphql-tag';
import { DeleteWalletCommand } from '../commands/delete.wallet.command';

const DELETE_WALLET = gql`
  mutation DeleteWallet(
    $id: ID!
  ) {
    deleteWallet(
      input: {
        id: $id
      }
    ) {
      id
      isDeleted
      isLocked
    }
  }
`;

@Injectable({ providedIn: 'root' })
export class DeleteWalletHandler {
  constructor(private readonly apollo: Apollo) { }

  handle(command: DeleteWalletCommand) {
    return this.apollo.mutate({
      mutation: DELETE_WALLET,
      variables: command,
    });
  }
}
