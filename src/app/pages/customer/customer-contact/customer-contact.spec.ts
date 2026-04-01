import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerContact } from './customer-contact';

describe('CustomerContact', () => {
  let component: CustomerContact;
  let fixture: ComponentFixture<CustomerContact>;

  const mockContactInfo = {
    email: 'john@test.com',
    company: 'Acme',
    address: '123 Main St',
    city: 'Springfield',
    country: 'US',
    created: '2025-01-01',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerContact],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerContact);
    fixture.componentRef.setInput('contactInfo', mockContactInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
