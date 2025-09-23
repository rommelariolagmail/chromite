import { Injectable } from '@angular/core';
import { MediatorService } from '../../services/mediator.service';
import { UpsertWalletCommand } from '../../commands/upsert-wallet.command';

@Injectable()
export class UpsertWalletHandler {
  constructor(private mediator: MediatorService) { }

  upsertWallet(command: UpsertWalletCommand) {
    const gqlMutation = `
      mutation($walletId: Long, $userId: Long!, $accountId: Long!, $currencyCode: String!, $balance: Decimal!) {
        upsertWallet(walletId: $walletId, userId: $userId, accountId: $accountId, currencyCode: $currencyCode, balance: $balance) {
          data { walletId userId accountId currencyCode balance }
        }
      }`;
    return this.mediator.sendCommand(gqlMutation, command);
  }
}
