import {
  AfterContentInit,
  Component,
  contentChild,
  input,
  signal,
  TemplateRef,
} from '@angular/core';
import { IInvoiceTable } from '../../core/models/types/invoice_table';
import { ISubscriptionTable } from '../../core/models/types/subscription_table';
import { TableColumn } from '../../core/models/types/table_column';
import { CurrencyPipe, DatePipe, NgTemplateOutlet, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'frisbii-data-table',
  imports: [TitleCasePipe, CurrencyPipe, DatePipe, NgTemplateOutlet],
  templateUrl: './data-table.html',
  styleUrl: './data-table.scss',
})
export class DataTable<T extends IInvoiceTable | ISubscriptionTable> implements AfterContentInit {
  readonly columns = input.required<TableColumn<T>[]>();
  readonly rows = input.required<T[]>();
  readonly actionItemColumnName = input<string>('Action');

  actionTemplate = contentChild<TemplateRef<any>>('action');

  hasActionColumn = signal(false);

  ngAfterContentInit(): void {
    this.hasActionColumn.set(!!this.actionTemplate());
  }
}
