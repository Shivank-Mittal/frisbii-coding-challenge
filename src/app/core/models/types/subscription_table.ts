import { INDICATOR_SUBSCRIPTION } from '../enums/indicator';

export type ISubscriptionTable = {
  handle: string;
  indicator: INDICATOR_SUBSCRIPTION;
  plan: string;
  createDate: string;
};
