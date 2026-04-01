import { ICustomer } from '../../core/models/ICustomer';
import { IInvoiceInfo } from '../../core/models/IInvoice';
import { ISubscriptionInfo } from '../../core/models/ISubscription';
import { IInvoiceTable } from '../../core/models/types/invoice_table';
import { ISubscriptionTable } from '../../core/models/types/subscription_table';
import { kpi } from '../../core/models/types/kpi';
import { INDICATOR_INVOICE, INDICATOR_SUBSCRIPTION } from '../../core/models/enums/indicator';

export function toSubscriptionKpis(customer: ICustomer | undefined): kpi[] {
  return [
    { label: 'Settled Invoices', value: customer?.settled_invoices ?? 0, format: 'number' },
    { label: 'Settled Amount', value: customer?.settled_amount ?? 0, format: 'currency' },
    { label: 'Pending', value: customer?.pending_invoices ?? 0, format: 'number' },
    { label: 'Failed', value: customer?.failed_invoices ?? 0, format: 'number' },
    { label: 'Active Subs', value: customer?.active_subscriptions ?? 0, format: 'number' },
    { label: 'Cancelled', value: customer?.cancelled_subscriptions ?? 0, format: 'number' },
    { label: 'On Hold', value: customer?.on_hold_subscriptions ?? 0, format: 'number' },
    { label: 'Expired', value: customer?.expired_subscriptions ?? 0, format: 'number' },
  ];
}

export function toContactInfo(customer: ICustomer | undefined) {
  return {
    email: customer?.email ?? '',
    company: customer?.company ?? '',
    address: customer?.address ?? '',
    city: customer?.city ?? '',
    country: customer?.country ?? '',
    created: customer?.created ?? '',
  };
}

export function toInvoiceRows(info: IInvoiceInfo | undefined): IInvoiceTable[] {
  return (info?.content ?? []).map((invoice) => ({
    handle: invoice.handle,
    amount: invoice.amount,
    createDate: invoice.created,
    indicator: toInvoiceIndicator(invoice.state),
  }));
}

export function toSubscriptionRows(info: ISubscriptionInfo | undefined): ISubscriptionTable[] {
  return (info?.content ?? []).map((sub) => ({
    handle: sub.handle,
    createDate: sub.created,
    indicator: toSubscriptionIndicator(sub.state),
    plan: sub.plan,
  }));
}

function toInvoiceIndicator(state: string): INDICATOR_INVOICE {
  const map: Record<string, INDICATOR_INVOICE> = {
    created: INDICATOR_INVOICE.CREATED,
    pending: INDICATOR_INVOICE.PENDING,
    settled: INDICATOR_INVOICE.SETTLED,
    authorized: INDICATOR_INVOICE.AUTHORIZED,
    failed: INDICATOR_INVOICE.FAILED,
  };
  return map[state.toLowerCase()] ?? INDICATOR_INVOICE.UNKNOWN;
}

function toSubscriptionIndicator(state: string): INDICATOR_SUBSCRIPTION {
  const map: Record<string, INDICATOR_SUBSCRIPTION> = {
    active: INDICATOR_SUBSCRIPTION.ACTIVE,
    cancelled: INDICATOR_SUBSCRIPTION.CANCELED,
    canceled: INDICATOR_SUBSCRIPTION.CANCELED,
    expired: INDICATOR_SUBSCRIPTION.EXPIRED,
  };
  return map[state.toLowerCase()] ?? INDICATOR_SUBSCRIPTION.UNKNOWN;
}
