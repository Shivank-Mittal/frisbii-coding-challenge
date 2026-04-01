import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerHeader } from './customer-header';

describe('CustomerHeader', () => {
  let component: CustomerHeader;
  let fixture: ComponentFixture<CustomerHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerHeader);
    fixture.componentRef.setInput('first_name', 'John');
    fixture.componentRef.setInput('last_name', 'Doe');
    fixture.componentRef.setInput('handle', 'johndoe');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
