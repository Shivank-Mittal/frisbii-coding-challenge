import { Component, computed, inject, signal, untracked } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Customer } from '../../core/services/customer/customer';
import { SearchBar } from '../../shared/search-bar/search-bar';
import { SEARCH_VARIATIONS } from '../../core/models/enums/search-variations';
import { DatePipe, TitleCasePipe } from '@angular/common';
import {
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  of,
  startWith,
  Subject,
  switchMap,
  tap,
} from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { ICustomerList } from '../../core/models/ICustomerList';
import { ICustomer } from '../../core/models/ICustomer';
import { ErrorBox } from '../../shared/error-box/error-box';
import { Router } from '@angular/router';

@Component({
  selector: 'frisbii-customer-list',
  imports: [SearchBar, ReactiveFormsModule, TitleCasePipe, ErrorBox, DatePipe],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.scss',
})
export class CustomerList {
  private readonly customerService = inject(Customer);
  private readonly router = inject(Router);

  protected readonly tableColumns: { key: string; label: string; columnName: keyof ICustomer }[] = [
    { key: 'handle', label: 'Handle', columnName: 'handle' },
    { key: 'first_name', label: 'First Name', columnName: 'first_name' },
    { key: 'email', label: 'Email', columnName: 'email' },
    { key: 'company', label: 'Company', columnName: 'company' },
    { key: 'created', label: 'Created At', columnName: 'created' },
  ];

  protected readonly searchVariations = Object.values(SEARCH_VARIATIONS);
  protected readonly searchVariationControl = new FormControl<SEARCH_VARIATIONS>(
    SEARCH_VARIATIONS.CONTAINS,
    { nonNullable: true },
  );
  protected readonly searchVariationValue$ = this.searchVariationControl.valueChanges.pipe(
    startWith(this.searchVariationControl.value),
  );

  private readonly searchSubject = new Subject<string>();
  private readonly query$ = this.searchSubject.pipe(
    startWith(''),
    debounceTime(300),
    distinctUntilChanged(),
  );

  protected readonly searchedCustomerListInfo = toSignal(
    combineLatest([this.query$, this.searchVariationValue$]).pipe(
      tap(() => {
        this.isLoading.set(true);
        this.errorMessage.set(null);
      }),
      switchMap(([query, variation]) =>
        this.customerService.customerList(variation, query).pipe(
          catchError((error) => {
            this.isLoading.set(false);
            this.errorMessage.set(error.message);
            return of({} as ICustomerList);
          }),
          tap(() => this.isLoading.set(false)),
        ),
      ),
    ),
    { initialValue: {} as ICustomerList },
  );

  protected readonly customerList = computed(() => {
    return this.searchedCustomerListInfo().content || [];
  });

  protected readonly isLoading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly hasError = computed(() => {
    const haveErrorMessage = this.errorMessage() !== null;
    const loadingCompleted = untracked(() => !this.isLoading());
    return haveErrorMessage && loadingCompleted;
  });

  // handlers
  onSearchInputChange(value: string) {
    this.searchSubject.next(value);
  }

  onCustomerSelected(customer: ICustomer) {
    this.router.navigate(['/customer', customer.handle]);
  }
}
