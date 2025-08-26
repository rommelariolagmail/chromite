import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import gql from 'graphql-tag';
import { UpsertWalletCommand } from '../commands/upsert.wallet.command';

const UPSERT_WALLET = gql`
  mutation UpsertWallet(
    $walletId: ID
    $userId: ID!
    $accountId: ID!
    $currencyCode: String!
    $balance: Float!
  ) {
    upsertWallet(
      input: {
        walletId: $walletId
        userId: $userId
        accountId: $accountId
        currencyCode: $currencyCode
        balance: $balance
      }
    ) {
      walletId
      userId
      accountId
      currencyCode
      balance
    }
  }
`;

@Injectable({ providedIn: 'root' })
export class UpsertWalletHandler {
  constructor(private readonly apollo: Apollo) { }

  handle(command: UpsertWalletCommand) {
    return this.apollo.mutate({
      mutation: UPSERT_WALLET,
      variables: command,
    });
  }
}
