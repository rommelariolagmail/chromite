import { Injectable } from '@angular/core';
import { MediatorService } from '../../services/mediator.service';
import { UpsertWalletCommand } from '../../commands/upsert-wallet.command';

@Injectable()
export class UpsertWalletHandler {
  constructor(private mediator: MediatorService) { }

  upsertWallet(command: UpsertWalletCommand) {
    const gqlMutation = `
      mutation( 
        $userId: Long!,
        $accountId: Long!, 
        $currencyCode: String!, 
        $balance: Decimal!,
        $type: WalletType!,
        ) {
          upsertWallet( 
            input: {
              userId: $userId, 
              accountId: $accountId, 
              currencyCode: $currencyCode,
              balance: $balance,
              type: $type,
            }
          ) {
            data { 
              userId 
              accountId 
              currencyCode 
              balance
              type
            }
          }
        }`;
    return this.mediator.sendCommand(gqlMutation, command);
  }
}
