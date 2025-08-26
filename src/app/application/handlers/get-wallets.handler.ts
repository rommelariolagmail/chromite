import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import gql from 'graphql-tag';
import { GetWalletsQuery } from '../queries/get.wallet.query'

const GET_WALLETS = gql`
  query GetWallets($page: Int, $pageSize: Int) {
    wallets(paging: { page: $page, pageSize: $pageSize }) {
      items {
        walletId
        userId
        accountId
        balance
        currencyCode
        isDeleted
        isLocked
      }
      totalCount
    }
  }
`;

@Injectable({ providedIn: 'root' })
export class GetWalletsHandler {
  constructor(private readonly apollo: Apollo) { }

  handle(query: GetWalletsQuery) {
    return this.apollo.watchQuery({
      query: GET_WALLETS,
      variables: query,
    }).valueChanges;
  }
}
