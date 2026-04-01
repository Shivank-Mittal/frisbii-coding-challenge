import { INDICATOR_INVOICE } from '../enums/indicator';

export type IInvoiceTable = {
  handle: string;
  indicator: INDICATOR_INVOICE;
  amount: number;
  createDate: string;
};
