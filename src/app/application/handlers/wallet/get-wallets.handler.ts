import { Injectable } from '@angular/core';
import { MediatorService } from '../../services/mediator.service';
import { GetWalletsQuery } from '../../queries/get-wallet.query';

@Injectable()
export class GetWalletsHandler {
  constructor(private mediator: MediatorService) { }

  //learn graphql first before touching this
  getWallets(query: GetWalletsQuery) {
    const gqlQuery = `
      query getWallets(
        $includeDeleted: Boolean!
      ) { 
        wallets(filters: {includeDeleted: $includeDeleted }) {
          success
          totalCount
          data {
            userId
            type
            isLocked
            isDeleted
            id
            currencyCode
            balance
            accountId
          }
        }
      }`;
    return this.mediator.sendQuery(gqlQuery, query);
  }
}
