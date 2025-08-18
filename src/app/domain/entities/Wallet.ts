export class Wallet {
  constructor(
    public Id: number,
    public UserId: string,
    public RealBalance: number,
    public BonusBalance: number,
    public WinningsBalance: number,
    public CurrencyCode: string,
    public IsDeleted: boolean,
    public IsLocked: boolean
  ) { }
}
