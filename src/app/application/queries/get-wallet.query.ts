export interface GetWalletsQuery {
  includeDeleted?: boolean;
  id?: number;
  userId?: number;
  accountId?: number;
  type?: number;
  balanceFrom?: number;
  balanceTo?: number;
  currencyCode?: string;
  isDeleted?: boolean;
  isLocked?: boolean;
  page?: number;
  pageSize?: number;
  sortDirection?: string;
  sortColumn?: string;
}
