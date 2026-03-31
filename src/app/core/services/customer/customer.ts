import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ICustomerList } from '../../models/ICustomerList';
import { environment } from '../../../../environments/environment';
import { SEARCH_VARIATIONS } from '../../models/enums/search-variations';

@Injectable({
  providedIn: 'root',
})
export class Customer {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = environment.baseApiUrl;
  private readonly endpoint = `${this.baseUrl}/list/customer`;

  private readonly customerVariationPram = {
    [SEARCH_VARIATIONS.CONTAINS]: 'handle_contains',
    [SEARCH_VARIATIONS.PREFIX]: 'handle_prefix',
    [SEARCH_VARIATIONS.EXACT]: 'handle',
  };

  customerList(variation: string = SEARCH_VARIATIONS.CONTAINS, handle?: string) {
    if (!handle) {
      return this.httpClient.get<ICustomerList>(this.endpoint);
    }

    const prams = this.getPrams(variation, handle);
    return this.httpClient.get<ICustomerList>(this.endpoint, { params: prams });
  }

  private getPrams(variation: string = SEARCH_VARIATIONS.CONTAINS, handle: string) {
    let params = new HttpParams();
    return params.set(this.customerVariationPram[variation as SEARCH_VARIATIONS], handle);
  }
}
