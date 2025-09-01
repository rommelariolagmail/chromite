import { Injectable } from '@angular/core';
import { MediatorService } from '../services/mediator.service';
import { GetWalletsQuery } from '../queries/get-wallet.query';

@Injectable()
export class GetWalletsHandler {
  constructor(private mediator: MediatorService) { }

  getWallets(query: GetWalletsQuery) {
    const gqlQuery = `
      query test($includeDeleted: Boolean!) {
  wallets(filters: { includeDeleted: $includeDeleted }) {
    data {
      id
      balance
      currencyCode
      isDeleted
    }
    success
  }
}`;
    return this.mediator.sendQuery(gqlQuery, query);
  }
}
