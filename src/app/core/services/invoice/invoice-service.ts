import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.prod';
import { IInvoiceInfo } from '../../models/IInvoice';

@Injectable({
  providedIn: 'root',
})
export class InvoiceService {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = environment.baseApiUrl;
  private readonly invoice = this.baseUrl + '/list/invoice';

  getInvoice(handle: string) {
    const httpPram = new HttpParams().set('customer', handle);
    return this.httpClient.get<IInvoiceInfo>(this.invoice, { params: httpPram });
  }
}
