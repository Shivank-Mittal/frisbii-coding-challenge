import { TestBed } from '@angular/core/testing';
import { CustomerFacade } from './customer-facade';
import { InvoiceService } from '../invoice/invoice-service';
import { SubscriptionService } from '../subscription/subscription-service';
import { Customer as CustomerService } from '../customer/customer';
import { firstValueFrom, of } from 'rxjs';

describe('CustomerFacade', () => {
  let service: CustomerFacade;

  const mockCustomerService = {
    getCustomer: vi.fn(),
  };

  const mockInvoiceService = {
    getInvoice: vi.fn(),
  };

  const mockSubscriptionService = {
    getSubscriptions: vi.fn(),
    modifySubscription: vi.fn(),
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CustomerFacade,
        { provide: CustomerService, useValue: mockCustomerService },
        { provide: InvoiceService, useValue: mockInvoiceService },
        { provide: SubscriptionService, useValue: mockSubscriptionService },
      ],
    });

    service = TestBed.inject(CustomerFacade);
    vi.clearAllMocks();
  });

  describe('load', () => {
    it('should combine results correctly', async () => {
      const handle = 'cust_123';

      const customer = { id: 1 };
      const invoiceInfo = { content: [] };
      const subscriptionInfo = { content: [] };

      mockCustomerService.getCustomer.mockReturnValue(of(customer));
      mockInvoiceService.getInvoice.mockReturnValue(of(invoiceInfo));
      mockSubscriptionService.getSubscriptions.mockReturnValue(of(subscriptionInfo));

      const result = await firstValueFrom(service.load(handle));

      expect(result).toEqual({
        customer,
        invoiceInfo,
        subscriptionInfo,
      });
    });
  });


  describe('modifySubscription', () => {
    it('should delegate to subscription service', () => {
      const handle = 'sub_123';
      const action = 'subscribe';

      mockSubscriptionService.modifySubscription.mockReturnValue(of({}));
      service.modifySubscription(handle, action).subscribe();
      expect(mockSubscriptionService.modifySubscription).toHaveBeenCalledWith(handle, action);
    });
  });
});
