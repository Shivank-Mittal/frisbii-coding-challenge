export interface ISubscriptionInfo {
  size: number;
  count: number;
  to: string;
  from: string;
  range: string;
  content: ISubscription[];
  next_page_token: string;
}

export interface ISubscription {
  handle: string;
  customer: string;
  plan: string;
  state: string;
  test: boolean;
  quantity: number;
  timezone: string;
  created: string;
  activated: string;
  renewing: boolean;
  currency: string;
  entitlements: any[];
  plan_version: number;
  start_date: string;
  grace_duration: number;
  current_period_start: string;
  next_period_start: string;
  first_period_start: string;
  is_cancelled: boolean;
  in_trial: boolean;
  has_started: boolean;
  renewal_count: number;
  payment_method_added: boolean;
  failed_invoices: number;
  failed_amount: number;
  cancelled_invoices: number;
  cancelled_amount: number;
  pending_invoices: number;
  pending_amount: number;
  dunning_invoices: number;
  dunning_amount: number;
  settled_invoices: number;
  settled_amount: number;
  refunded_amount: number;
  pending_additional_costs: number;
  pending_additional_cost_amount: number;
  transferred_additional_costs: number;
  transferred_additional_cost_amount: number;
  pending_credits: number;
  pending_credit_amount: number;
  transferred_credits: number;
  transferred_credit_amount: number;
  hosted_page_links: HostedPageLinks;
  active_payment_methods: string[];
  additional_entitlements: any[];
  excluded_entitlements: any[];
}

export interface HostedPageLinks {
  payment_info: string;
}
