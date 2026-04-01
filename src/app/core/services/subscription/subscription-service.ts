import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../../environments/environment.prod';
import { inject, Injectable } from '@angular/core';
import { ISubscriptionInfo } from '../../models/ISubscription';

@Injectable({
  providedIn: 'root',
})
export class SubscriptionService {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = environment.baseApiUrl;
  private readonly subscription = this.baseUrl + '/list/subscription';

  private readonly subscriptionManagement = {
    subscribe: (id: string) => `${this.baseUrl}/subscription/${id}/reactivate`,
    unsubscribe: (id: string) => `${this.baseUrl}/subscription/${id}/on_hold`,
  };

  getSubscriptions(handle: string) {
    const httpPram = new HttpParams().set('customer', handle);
    return this.httpClient.get<ISubscriptionInfo>(this.subscription, { params: httpPram });
  }

  modifySubscription(subscriptionId: string, action: 'subscribe' | 'unsubscribe') {
    const url = this.subscriptionManagement[action](subscriptionId);
    return this.httpClient.post(url, {});
  }
}
