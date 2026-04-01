import { TestBed } from '@angular/core/testing';

import { CustomerFacade } from './customer-facade';

describe('CustomerFacade', () => {
  let service: CustomerFacade;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomerFacade);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
