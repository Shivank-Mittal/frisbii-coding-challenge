import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { vi } from 'vitest';

import { CustomerList } from './customer-list';
import { Customer } from '../../core/services/customer/customer';
import { SEARCH_VARIATIONS } from '../../core/models/enums/search-variations';
import { ICustomer } from '../../core/models/ICustomer';
import { ICustomerList } from '../../core/models/ICustomerList';

import { customer as mockCustomer } from '../../mock/customer';

const mockCustomerList = (customers: ICustomer[], nextPageToken = ''): ICustomerList => ({
  size: customers.length,
  count: customers.length,
  to: '',
  from: '',
  range: '',
  content: customers,
  next_page_token: nextPageToken,
});

describe('CustomerList', () => {
  let component: CustomerList;
  let fixture: ComponentFixture<CustomerList>;
  let customerServiceMock: { customerList: ReturnType<typeof vi.fn> };
  let router: Router;

  const mockRouter = { navigate: vi.fn() };

  beforeEach(async () => {
    vi.useFakeTimers();

    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );

    customerServiceMock = {
      customerList: vi.fn().mockReturnValue(of(mockCustomerList([]))),
    };

    await TestBed.configureTestingModule({
      imports: [CustomerList],
      providers: [
        { provide: Customer, useValue: customerServiceMock },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerList);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should load initial customers on init', () => {
    customerServiceMock.customerList.mockReturnValue(
      of({ content: [{ handle: 'john' }], next_page_token: null }),
    );

    const fixture = TestBed.createComponent(CustomerList);
    fixture.detectChanges();
    vi.advanceTimersByTime(300);

    expect(customerServiceMock.customerList).toHaveBeenCalled();
  });
});
