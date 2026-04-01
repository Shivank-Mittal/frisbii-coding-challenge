import { TestBed } from '@angular/core/testing';
import { InvoiceService } from './invoice-service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '../../../../environments/environment.prod';

describe('InvoiceService', () => {
  let service: InvoiceService;
  let httpMock: HttpTestingController;
  let baseUrl = environment.baseApiUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [InvoiceService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(InvoiceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should call GET with correct URL and query param', () => {
    const handle = 'cust_123';

    service.getInvoice(handle).subscribe((res) => {
      expect(res).toEqual({ content: [] });
    });

    const req = httpMock.expectOne(
      (request) =>
        request.url === `${baseUrl}/list/invoice` && request.params.get('customer') === handle,
    );

    expect(req.request.method).toBe('GET');

    req.flush({ content: [] });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
