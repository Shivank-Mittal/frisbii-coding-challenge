export interface IInvoiceInfo {
  size: number;
  count: number;
  to: string;
  from: string;
  content: IInvoice[];
  range: string;
  next_page_token: string;
}

export interface IInvoice {
  id: string;
  handle: string;
  customer: string;
  subscription: string;
  plan: string;
  state: string;
  type: string;
  amount: number;
  number: number;
  currency: string;
  due: string;
  settled: string;
  credits: any[];
  created: string;
  plan_version: number;
  dunning_plan: string;
  discount_amount: number;
  org_amount: number;
  amount_vat: number;
  amount_ex_vat: number;
  settled_amount: number;
  refunded_amount: number;
  period_number: number;
  order_lines: OrderLine[];
  additional_costs: any[];
  transactions: Transaction[];
  period_from: string;
  period_to: string;
  accounting_number: string;
  accounting_created_date: string;
  credit_notes: any[];
}

export interface OrderLine {
  id: string;
  ordertext: string;
  amount: number;
  vat: number;
  quantity: number;
  origin: string;
  timestamp: string;
  amount_vat: number;
  amount_ex_vat: number;
  unit_amount: number;
  unit_amount_vat: number;
  unit_amount_ex_vat: number;
  amount_defined_incl_vat: boolean;
  origin_handle: string;
  period_from: string;
  period_to: string;
}

export interface Transaction {
  id: string;
  state: string;
  invoice: string;
  type: string;
  amount: number;
  currency: string;
  settled: string;
  created: string;
  payment_type: string;
  payment_method: string;
  card_transaction: CardTransaction;
  payment_context: string;
}

export interface CardTransaction {
  card: Card;
  fingerprint: string;
  provider: string;
  gw_id: string;
  card_type: string;
  transaction_card_type: string;
  exp_date: string;
  masked_card: string;
  card_country: string;
  acquirer_reference: string;
  text_on_statement: string;
}

export interface Card {
  id: string;
  state: string;
  customer: string;
  created: string;
  fingerprint: string;
  gw_ref: string;
  card_type: string;
  transaction_card_type: string;
  exp_date: string;
  masked_card: string;
  last_success: string;
  card_country: string;
}
