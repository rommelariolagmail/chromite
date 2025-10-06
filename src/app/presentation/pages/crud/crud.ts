import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GetWalletsHandler } from '../../../application/handlers/wallet/get-wallets.handler';
import { GetWalletsQuery } from '../../../application/queries/get-wallet.query';
import { UpsertWalletHandler } from '../../../application/handlers/wallet/upsert-wallet.handler';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-wallet-list',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  providers: [GetWalletsHandler, UpsertWalletHandler], // <-- Add this line
  template: `
    <button pButton (click)="testInsertWalletEntry()">
      Click this to insert an entry
    </button>
    <p>make sure there is no entry with userId: 5 </p>
    <h2 class="text-xl font-bold">Wallets</h2>
    <ul>
      <li *ngFor="let wallet of wallets">
        <div *ngFor="let key of walletKeys(wallet)">
          <b>{{ key }}:</b> {{ wallet[key] }}
        </div>
        <hr>
      </li>
    </ul>
  `
})
export class WalletListComponent implements OnInit {
  wallets: any[] = [];

  constructor(private getWalletsHandler: GetWalletsHandler,
    private upsertWalletHandler: UpsertWalletHandler) { }

  ngOnInit(): void {
    const query: GetWalletsQuery = {
      includeDeleted: false // Set filters as needed
    };
    this.getWalletsHandler.getWallets(query).subscribe((result: any) => {
      // Adjust according to the actual result structure
      this.wallets = result?.data?.wallets?.data || [];
    });
  }

  walletKeys(wallet: any): string[] {
    return wallet ? Object.keys(wallet) : [];
  }

  testInsertWalletEntry() {
    // Tip: Use signals for local state and keep logic pure and predictable.
    // Accessibility: Ensure feedback for success/failure is visible to all users.
    // Performance: Avoid unnecessary change detection cycles.

    // Example wallet entry to insert
    // you can change this
    const newWallet = {
      userId: 5,
      accountId: 5,
      currencyCode: 'PHP',
      type: "BONUS",
      balance: 109,
    };

    // Assuming your handler has an insertWallet method returning an observable
    this.upsertWalletHandler.upsertWallet(newWallet).subscribe((response: any) => { 
      if (response) {
        console.log(response);
      }
    });
  }
}
