import { Injectable } from '@angular/core';
import { MediatorService } from '../../services/mediator.service';
import { UpdateWalletCommand } from '../../commands/update-wallet.command';

@Injectable()
export class UpdateWalletHandler {
  constructor(private mediator: MediatorService) { }

  updateWallet(command: UpdateWalletCommand) {
    const gqlMutation = `
      mutation($id: Long!, $isDeleted: Boolean, $isLocked: Boolean) {
        updateWallet(id: $id, isDeleted: $isDeleted, isLocked: $isLocked) {
          data { id isDeleted isLocked }
        }
      }`;
    return this.mediator.sendCommand(gqlMutation, command);
  }
}
