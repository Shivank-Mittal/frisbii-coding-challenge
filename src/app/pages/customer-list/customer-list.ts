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
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ICustomer } from '../../core/models/ICustomer';
import { ErrorBox } from '../../shared/error-box/error-box';
import { Router } from '@angular/router';
import { InfiniteScrollDirective } from '../../core/directives/infinite-scroll-directive';

@Component({
  selector: 'frisbii-customer-list',
  imports: [
    SearchBar,
    ReactiveFormsModule,
    TitleCasePipe,
    ErrorBox,
    DatePipe,
    InfiniteScrollDirective,
  ],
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

  protected readonly customerList = signal<ICustomer[]>([]);

  protected readonly isLoading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly hasError = computed(() => {
    const haveErrorMessage = this.errorMessage() !== null;
    const loadingCompleted = untracked(() => !this.isLoading());
    return haveErrorMessage && loadingCompleted;
  });
  protected readonly nextPageToken = signal<string | null>(null);
  protected readonly hasMore = signal(true);

  private readonly loadMore$ = new Subject<void>();
  private readonly currentQuery = signal('');
  private readonly currentVariation = signal<SEARCH_VARIATIONS>(SEARCH_VARIATIONS.CONTAINS);

  constructor() {
    combineLatest([this.query$, this.searchVariationValue$])
      .pipe(
        tap(() => this.reset()),
        switchMap(([query, variation]) => this.fetchPage(query, variation, null)),
        takeUntilDestroyed(),
      )
      .subscribe();

    this.loadMore$
      .pipe(
        switchMap(() =>
          this.fetchPage(
            untracked(() => this.currentQuery()),
            untracked(() => this.currentVariation()),
            untracked(() => this.nextPageToken()),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe();
  }

  // handlers
  onSearchInputChange(value: string) {
    this.searchSubject.next(value);
  }

  onCustomerSelected(customer: ICustomer) {
    this.router.navigate(['/customer', customer.handle]);
  }

  onScrolledToEnd(): void {
    if (!this.isLoading() && this.hasMore()) {
      this.loadMore$.next();
    }
  }

  private fetchPage(query: string, variation: SEARCH_VARIATIONS, cursor: string | null) {
    this.isLoading.set(true);
    this.currentQuery.set(query);
    this.currentVariation.set(variation);

    return this.customerService.customerList(variation, query, cursor ?? undefined).pipe(
      tap((result) => {
        this.customerList.update((prev) => [...prev, ...(result.content ?? [])]);
        this.nextPageToken.set(result.next_page_token ?? null);
        this.hasMore.set(!!result.next_page_token);
        this.isLoading.set(false);
      }),
      catchError((err) => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
        return of(null);
      }),
    );
  }

  private reset(): void {
    this.customerList.set([]);
    this.nextPageToken.set(null);
    this.hasMore.set(true);
    this.errorMessage.set(null);
  }
}
