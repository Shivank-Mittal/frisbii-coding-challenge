import {
  toSubscriptionKpis,
  toContactInfo,
  toInvoiceRows,
  toSubscriptionRows,
} from './customer.mapper';

import { INDICATOR_INVOICE, INDICATOR_SUBSCRIPTION } from '../../core/models/enums/indicator';

describe('Customer Mapper', () => {
  describe('toSubscriptionKpis', () => {
    it('should map customer data to subscription KPIs', () => {
      const customer: any = {
        settled_invoices: 10,
        settled_amount: 500,
        pending_invoices: 2,
        failed_invoices: 1,
        active_subscriptions: 3,
        cancelled_subscriptions: 1,
        on_hold_subscriptions: 0,
        expired_subscriptions: 4,
      };

      const kpis = toSubscriptionKpis(customer);

      expect(kpis).toEqual([
        { label: 'Settled Invoices', value: 10, format: 'number' },
        { label: 'Settled Amount', value: 500, format: 'currency' },
        { label: 'Pending', value: 2, format: 'number' },
        { label: 'Failed', value: 1, format: 'number' },
        { label: 'Active Subs', value: 3, format: 'number' },
        { label: 'Cancelled', value: 1, format: 'number' },
        { label: 'On Hold', value: 0, format: 'number' },
        { label: 'Expired', value: 4, format: 'number' },
      ]);
    });

    it('should return empty KPIs when customer is undefined', () => {
      const result = toSubscriptionKpis(undefined);
      result.forEach((kpi) => {
        expect(kpi.value).toBe(0);
      });
    });
  });

  describe('toContactInfo', () => {
    it('should map customer contact info', () => {
      const customer: any = {
        email: 'test@mail.com',
        company: 'Test Inc',
        address: '123 Street',
        city: 'Paris',
        country: 'France',
        created: '2024-01-01',
        phone: '123456789',
        first_name: 'John',
        last_name: 'Doe',
      };

      const extrakeys = ['phone', 'first_name', 'last_name'];

      const result = toContactInfo(customer);
      extrakeys.forEach((key) => {
        expect(result).not.toHaveProperty(key);
      });

      expect(result).toMatchObject({
        email: 'test@mail.com',
        company: 'Test Inc',
        address: '123 Street',
        city: 'Paris',
        country: 'France',
        created: '2024-01-01',
      });
    });

    it('should ignore the extra keys', () => {
      const customer: any = {
        email: 'test@mail.com',
        company: 'Test Inc',
        address: '123 Street',
        city: 'Paris',
        country: 'France',
        created: '2024-01-01',
        phone: '123456789',
        first_name: 'John',
        last_name: 'Doe',
      };

      const extrakeys = ['phone', 'first_name', 'last_name'];

      const result = toContactInfo(customer);
      extrakeys.forEach((key) => {
        expect(result).not.toHaveProperty(key);
      });
    });

    it('should return empty values when customer is undefined', () => {
      const result = toContactInfo(undefined);

      expect(result).toEqual({
        email: '',
        company: '',
        address: '',
        city: '',
        country: '',
        created: '',
      });
    });

    describe('toInvoiceRows', () => {
      it('should map invoice rows correctly', () => {
        const info: any = {
          content: [
            { handle: 'inv1', amount: 100, created: '2024', state: 'settled' },
            { handle: 'inv2', amount: 200, created: '2024', state: 'FAILED' },
          ],
        };

        const result = toInvoiceRows(info);

        expect(result).toEqual([
          {
            handle: 'inv1',
            amount: 100,
            createDate: '2024',
            indicator: INDICATOR_INVOICE.SETTLED,
          },
          {
            handle: 'inv2',
            amount: 200,
            createDate: '2024',
            indicator: INDICATOR_INVOICE.FAILED,
          },
        ]);
      });

      it('should return empty array when no content', () => {
        expect(toInvoiceRows(undefined)).toEqual([]);
      });

      it('should fallback to UNKNOWN indicator', () => {
        const info: any = {
          content: [{ handle: 'inv', amount: 100, created: '2024', state: 'random' }],
        };

        const result = toInvoiceRows(info);
        expect(result[0].indicator).toBe(INDICATOR_INVOICE.UNKNOWN);
      });
    });

    describe('toSubscriptionRows', () => {
      it('should map subscription rows correctly', () => {
        const info: any = {
          content: [
            { handle: 'sub1', created: '2024', state: 'active', plan: 'pro' },
            { handle: 'sub2', created: '2024', state: 'CANCELED', plan: 'basic' },
          ],
        };

        const result = toSubscriptionRows(info);

        expect(result).toEqual([
          {
            handle: 'sub1',
            createDate: '2024',
            indicator: INDICATOR_SUBSCRIPTION.ACTIVE,
            plan: 'pro',
          },
          {
            handle: 'sub2',
            createDate: '2024',
            indicator: INDICATOR_SUBSCRIPTION.CANCELED,
            plan: 'basic',
          },
        ]);
      });

      it('should support both "cancelled" and "canceled"', () => {
        const info: any = {
          content: [{ handle: 'sub', created: '2024', state: 'cancelled', plan: 'pro' }],
        };

        const result = toSubscriptionRows(info);

        expect(result[0].indicator).toBe(INDICATOR_SUBSCRIPTION.CANCELED);
      });

      it('should fallback to UNKNOWN indicator', () => {
        const info: any = {
          content: [{ handle: 'sub', created: '2024', state: 'weird', plan: 'pro' }],
        };

        const result = toSubscriptionRows(info);

        expect(result[0].indicator).toBe(INDICATOR_SUBSCRIPTION.UNKNOWN);
      });

      it('should return empty array when no content', () => {
        expect(toSubscriptionRows(undefined)).toEqual([]);
      });
    });
  });
});
