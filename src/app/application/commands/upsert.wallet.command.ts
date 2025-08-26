export interface UpsertWalletCommand {
  walletId?: number;
  userId: number;
  accountId: number;
  currencyCode: string;
  balance: number;
}
