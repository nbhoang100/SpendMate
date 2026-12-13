import { describe, expect, it } from '@jest/globals';

import type { PlannedNotification } from '@6pm/domain';
import { translatorFor } from '@6pm/i18n';

import { openMemoryDb } from '../backup/test/memory-db';
import { readNotificationMemory, writeNotificationMemory } from '../../data/notification-settings';
import { createMoneyStore } from '../../data/money-store';
import { MAX_SCHEDULED, notificationRequestsOf } from './notification-requests';
import type { NotificationRequest } from './notification-schedule';
import type { WordsContext } from './notification-words';

const translate = translatorFor('ios');
const words = {
  t: (key: string, params?: Record<string, string | number>) =>
    (translate as (l: string, k: string, p?: object) => string)('vi', key, params),
  dayMonth: () => '30 tháng 11',
  money: { short: (amount: number) => `${amount}` },
  tone: 'plain',
  amounts: false,
  payday: null,
} as unknown as WordsContext;

const payday: PlannedNotification = {
  kind: 'payday',
  id: 'payday:2026-11-30',
  day: '2026-11-30',
  at: new Date(2026, 10, 30, 8, 30),
};
const capture: PlannedNotification = {
  kind: 'capture',
  id: 'capture-quiet:alert',
  day: '2026-12-01',
  at: new Date(2026, 11, 1, 9),
  way: 'alert',
  bank: 'MB',
  days: 3,
};
const bill = (id: string, at: Date): NotificationRequest => ({
  id: `bill-remind:${id}:${at.toISOString().slice(0, 10)}`,
  kind: 'reminders',
  at,
  body: `Hoá đơn ${id}`,
  data: { billId: id },
});

describe('merging what to schedule', () => {
  it('keeps payday and capture on their own days, words chosen, soonest first', () => {
    const requests = notificationRequestsOf({ planned: [capture, payday], bills: [], words });
    expect(requests.map((r) => r.id)).toEqual(['payday:2026-11-30', 'capture-quiet:alert']);
    expect(requests.every((r) => r.body.length > 0)).toBe(true);
  });

  it('a bill reminder wins its day over payday, one notification that day', () => {
    const requests = notificationRequestsOf({
      planned: [payday],
      bills: [bill('dien', new Date(2026, 10, 30, 9))],
      words,
    });
    expect(requests).toHaveLength(1);
    expect(requests[0]?.kind).toBe('reminders');
  });

  it('two bills the same day still send one, the first by id', () => {
    const requests = notificationRequestsOf({
      planned: [],
      bills: [bill('nuoc', new Date(2026, 10, 30, 9)), bill('dien', new Date(2026, 10, 30, 9))],
      words,
    });
    expect(requests.map((r) => r.data?.billId)).toEqual(['dien']);
  });

  it('caps the pending list under the iOS limit', () => {
    const bills = Array.from({ length: MAX_SCHEDULED + 10 }, (_, i) =>
      bill(`b${i}`, new Date(2026, 11, 1 + i, 9)),
    );
    expect(notificationRequestsOf({ planned: [], bills, words })).toHaveLength(MAX_SCHEDULED);
  });
});

describe('scheduler memory', () => {
  it('round-trips what was told, empty before anything was kept', async () => {
    const db = openMemoryDb();
    const store = createMoneyStore(db, '2026-11-25');
    expect(await readNotificationMemory(db)).toEqual({ quietTold: {} });
    await writeNotificationMemory(store, { quietTold: { alert: '2026-11-28T02:00:00.000Z' } });
    expect(await readNotificationMemory(db)).toEqual({
      quietTold: { alert: '2026-11-28T02:00:00.000Z' },
    });
  });
});
