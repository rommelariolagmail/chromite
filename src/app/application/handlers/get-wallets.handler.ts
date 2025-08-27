import { Injectable } from '@angular/core';
import { MediatorService } from '../services/mediator.service';
import { GetWalletsQuery } from '../queries/get-wallet.query';

@Injectable()
export class GetWalletsHandler {
  constructor(private mediator: MediatorService) { }

  getWallets(query: GetWalletsQuery) {
    const gqlQuery = `
      query test {
  wallets(filters: { includeDeleted: true }) {
    data {
      balance
      id
    }
    success
  }
}`;
    return this.mediator.sendQuery(gqlQuery, query);
  }
}
