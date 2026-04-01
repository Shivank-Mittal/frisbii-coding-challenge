import { TestBed } from '@angular/core/testing';
import { SubscriptionService } from './subscription-service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '../../../../environments/environment';

describe('SubscriptionService', () => {
  let service: SubscriptionService;
  let httpMock: HttpTestingController;
  let baseUrl = environment.baseApiUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SubscriptionService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(SubscriptionService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call GET with correct URL and params', () => {
    const handle = 'john123';
    service.getSubscriptions(handle).subscribe();

    const req = httpMock.expectOne(
      (request) =>
        request.url === `${baseUrl}/list/subscription` && request.params.get('customer') === handle,
    );

    expect(req.request.method).toBe('GET');
    req.flush({ content: [] });
  });

  it('should call POST reactivate endpoint for subscribe', () => {
    const id = 'sub123';
    service.modifySubscription(id, 'subscribe').subscribe();

    const req = httpMock.expectOne(`${baseUrl}/subscription/${id}/reactivate`);

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({});
    req.flush({});
  });

  it('should call POST on_hold endpoint for unsubscribe', () => {
    const id = 'sub456';

    service.modifySubscription(id, 'unsubscribe').subscribe();

    const req = httpMock.expectOne(`${baseUrl}/subscription/${id}/on_hold`);

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({});

    req.flush({});
  });
});
