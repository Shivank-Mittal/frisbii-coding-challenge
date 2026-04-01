import { ICustomer } from './ICustomer';
import { IInvoiceInfo } from './IInvoice';
import { ISubscriptionInfo } from './ISubscription';

export interface ICustomerAggregated {
  customer: ICustomer;
  invoiceInfo: IInvoiceInfo;
  subscriptionInfo: ISubscriptionInfo;
}
