import { ICustomer } from './ICustomer';

export interface ICustomerList {
  size: number;
  count: number;
  to: string;
  from: string;
  range: string;
  content: ICustomer[];
  next_page_token: string;
}
