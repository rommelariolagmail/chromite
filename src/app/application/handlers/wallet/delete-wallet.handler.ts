import { Injectable } from '@angular/core';
import { MediatorService } from '../../services/mediator.service';
import { DeleteWalletCommand } from '../../commands/delete-wallet.command';

@Injectable()
export class DeleteWalletHandler {
  constructor(private mediator: MediatorService) { }

  deleteWallet(command: DeleteWalletCommand) {
    const gqlMutation = `
      mutation($id: Long!) {
        deleteWallet(id: $id) {
          data { id isDeleted isLocked }
        }
      }`;
    return this.mediator.sendCommand(gqlMutation, command);
  }
}
