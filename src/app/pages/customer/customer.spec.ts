import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { Customer } from './customer';
import { CustomerFacade } from '../../core/services/facade/customer-facade';

describe('Customer', () => {
  let component: Customer;
  let fixture: ComponentFixture<Customer>;

  const mockFacade = {
    load: vi.fn().mockReturnValue(
      of({
        customer: {
          handle: 'johndoe',
          first_name: 'John',
          last_name: 'Doe',
          email: 'john@test.com',
          company: 'Acme',
          address: '',
          city: '',
          country: '',
          created: '',
        },
        invoiceInfo: { invoices: [], summary: {} },
        subscriptionInfo: { subscriptions: [], summary: {} },
      }),
    ),
    modifySubscription: vi.fn(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Customer],
      providers: [{ provide: CustomerFacade, useValue: mockFacade }],
    }).compileComponents();

    fixture = TestBed.createComponent(Customer);
    fixture.componentRef.setInput('handle', 'johndoe');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
