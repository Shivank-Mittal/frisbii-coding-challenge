import { TableColumn } from '../../core/models/types/table_column';
import { IInvoiceTable } from '../../core/models/types/invoice_table';
import { ISubscriptionTable } from '../../core/models/types/subscription_table';

const INVOICE_COLUMN: (keyof IInvoiceTable)[] = ['handle', 'amount', 'createDate', 'indicator'];
const SUBSCRIPTION_COLUMN: (keyof ISubscriptionTable)[] = [
  'handle',
  'createDate',
  'indicator',
  'plan',
];

// A Record-based approach: add/remove columns in one place, no switch needed.
const INVOICE_COLUMN_FORMAT: Record<keyof IInvoiceTable, TableColumn<IInvoiceTable>['format']> = {
  handle: 'text',
  amount: 'currency',
  createDate: 'date',
  indicator: 'badge',
};

const SUBSCRIPTION_COLUMN_FORMAT: Record<
  keyof ISubscriptionTable,
  TableColumn<ISubscriptionTable>['format']
> = {
  handle: 'text',
  createDate: 'date',
  indicator: 'badge',
  plan: 'text',
};

export function invoiceColumns(): TableColumn<IInvoiceTable>[] {
  const keys: (keyof IInvoiceTable)[] = INVOICE_COLUMN;
  return keys.map((key) => ({ key, columnName: key, format: INVOICE_COLUMN_FORMAT[key] }));
}

export function subscriptionColumns(): TableColumn<ISubscriptionTable>[] {
  const keys: (keyof ISubscriptionTable)[] = SUBSCRIPTION_COLUMN;
  return keys.map((key) => ({ key, columnName: key, format: SUBSCRIPTION_COLUMN_FORMAT[key] }));
}
