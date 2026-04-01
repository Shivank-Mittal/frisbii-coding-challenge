import { inject, Injectable } from '@angular/core';
import { combineLatest, Observable } from 'rxjs';
import { InvoiceService } from '../invoice/invoice-service';
import { SubscriptionService } from '../subscription/subscription-service';
import { Customer as CustomerService } from '../customer/customer';
import { ICustomerAggregated } from '../../models/ICustomer-aggrigated';

@Injectable({
  providedIn: 'root',
})
export class CustomerFacade {
  private readonly customerService = inject(CustomerService);
  private readonly invoiceService = inject(InvoiceService);
  private readonly subscriptionService = inject(SubscriptionService);

  load(handle: string): Observable<ICustomerAggregated> {
    return combineLatest({
      customer: this.customerService.getCustomer(handle),
      invoiceInfo: this.invoiceService.getInvoice(handle),
      subscriptionInfo: this.subscriptionService.getSubscriptions(handle),
    });
  }

  modifySubscription(handle: string, action: 'subscribe' | 'unsubscribe') {
    return this.subscriptionService.modifySubscription(handle, action);
  }
}
