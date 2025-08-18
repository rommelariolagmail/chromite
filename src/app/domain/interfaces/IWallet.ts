export interface IWallet {
  Id: number,
  UserId: string,
  RealBalance: number,
  BonusBalance: number,
  WinningsBalance: number,
  CurrencyCode: string,
  IsDeleted: boolean,
  IsLocked: boolean
}
