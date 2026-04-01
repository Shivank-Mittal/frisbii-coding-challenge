import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ICustomerList } from '../../models/ICustomerList';
import { environment } from '../../../../environments/environment';
import { SEARCH_VARIATIONS } from '../../models/enums/search-variations';
import { ICustomer } from '../../models/ICustomer';

@Injectable({
  providedIn: 'root',
})
export class Customer {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = environment.baseApiUrl;
  private readonly endpoint = {
    customerList: `${this.baseUrl}/list/customer`,
    customer: `${this.baseUrl}/customer`,
  };

  private readonly customerVariationPram = {
    [SEARCH_VARIATIONS.CONTAINS]: 'handle_contains',
    [SEARCH_VARIATIONS.PREFIX]: 'handle_prefix',
    [SEARCH_VARIATIONS.EXACT]: 'handle',
  };

  customerList(
    variation: string = SEARCH_VARIATIONS.CONTAINS,
    handle?: string,
    nextPageToken?: string,
  ) {
    let params = new HttpParams();

    if (handle) {
      params = params.set(this.customerVariationPram[variation as SEARCH_VARIATIONS], handle);
    }

    if (nextPageToken) {
      params = params.set('next_page_token', nextPageToken);
    }

    return this.httpClient.get<ICustomerList>(this.endpoint.customerList, { params });
  }

  getCustomer(handle: string) {
    const uri = `${this.endpoint.customer}/${handle}`;
    return this.httpClient.get<ICustomer>(uri);
  }
}
