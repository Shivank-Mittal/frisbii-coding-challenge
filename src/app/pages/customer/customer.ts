import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { CustomerHeader } from './customer-header/customer-header';
import { Customer as CustomerService } from '../../core/services/customer/customer';
import { ICustomer } from '../../core/models/ICustomer';
import { CustomerContact } from './customer-contact/customer-contact';
import { Kpi } from '../../shared/kpi/kpi';
import { kpi } from '../../core/models/types/kpi';
import { IInvoiceInfo } from '../../core/models/IInvoice';
import { IInvoiceTable } from '../../core/models/types/invoice_table';
import { TableColumn } from '../../core/models/types/table_column';
import { INDICATOR_INVOICE, INDICATOR_SUBSCRIPTION } from '../../core/models/enums/indicator';
import { SubscriptionService } from '../../core/services/subscription/subscription-service';
import { ISubscriptionInfo } from '../../core/models/ISubscription';
import { ISubscriptionTable } from '../../core/models/types/subscription_table';
import { DataTable } from '../../shared/data-table/data-table';
import { CustomerFacade } from '../../core/services/facade/customer-facade';
import { ICustomerAggregated } from '../../core/models/ICustomer-aggrigated';
import { invoiceColumns, subscriptionColumns } from './customer.column';
import {
  toContactInfo,
  toSubscriptionKpis,
  toInvoiceRows,
  toSubscriptionRows,
} from './customer.mapper';
import { ErrorBox } from '../../shared/error-box/error-box';

@Component({
  selector: 'frisbii-customer',
  imports: [CustomerHeader, CustomerContact, Kpi, DataTable, ErrorBox],
  templateUrl: './customer.html',
  styleUrl: './customer.scss',
})
export class Customer {
  handle = input.required<string>();

  customerFacadeService = inject(CustomerFacade);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly data = signal<ICustomerAggregated | null>(null);

  readonly contactInfo = computed(() => toContactInfo(this.data()?.customer));
  readonly kpis = computed(() => toSubscriptionKpis(this.data()?.customer));
  readonly invoiceRows = computed(() => toInvoiceRows(this.data()?.invoiceInfo));
  readonly subscriptionRows = computed(() => toSubscriptionRows(this.data()?.subscriptionInfo));

  readonly invoiceColumns = invoiceColumns();
  readonly subscriptionColumns = subscriptionColumns();

  readonly INDICATOR = INDICATOR_SUBSCRIPTION;

  constructor() {
    effect((onCleanup) => {
      const handle = this.handle();
      if (!handle) return;

      this.loading.set(true);
      this.error.set(null);

      const sub = this.customerFacadeService.load(handle).subscribe({
        next: (data) => {
          this.data.set(data);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set(err?.message ?? 'Failed to load customer');
          this.loading.set(false);
        },
      });

      onCleanup(() => sub.unsubscribe());
    });
  }

  // handlers
  onSubscriptionRowClick(subscription: ISubscriptionTable) {
    const action =
      subscription.indicator === INDICATOR_SUBSCRIPTION.ACTIVE ? 'unsubscribe' : 'subscribe';

    this.optimisticUpdate(subscription.handle, action);
    this.customerFacadeService.modifySubscription(subscription.handle, action).subscribe({
      error: (error) => {
        console.error('Failed to modify subscription', error);
        this.optimisticUpdate(
          subscription.handle,
          action === 'subscribe' ? 'unsubscribe' : 'subscribe',
        );
      },
    });
  }

  private optimisticUpdate(handle: string, action: 'subscribe' | 'unsubscribe') {
    const newIndicator =
      action === 'subscribe' ? INDICATOR_SUBSCRIPTION.ACTIVE : INDICATOR_SUBSCRIPTION.CANCELED;

    this.data.update((current) => {
      if (!current) return current;

      const updatedContent = current.subscriptionInfo.content.map((sub) =>
        sub.handle === handle ? { ...sub, state: newIndicator } : sub,
      );

      return {
        ...current,
        subscriptionInfo: { ...current.subscriptionInfo, content: updatedContent },
      };
    });
  }
}
