import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GetWalletsHandler } from '../../../application/handlers/wallet/get-wallets.handler';
import { GetWalletsQuery } from '../../../application/queries/get-wallet.query';

@Component({
  selector: 'app-wallet-list',
  standalone: true,
  imports: [CommonModule],
  providers: [GetWalletsHandler], // <-- Add this line
  template: `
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

  constructor(private getWalletsHandler: GetWalletsHandler) { }

  ngOnInit(): void {
    const query: GetWalletsQuery = {
      includeDeleted: false // Set filters as needed
    };
    this.getWalletsHandler.getWallets(query).subscribe((result: any) => {
      // Adjust according to the actual result structure
      this.wallets = result?.data.wallets?.data || [];
    });
  }

  walletKeys(wallet: any): string[] {
    return wallet ? Object.keys(wallet) : [];
  }
}
