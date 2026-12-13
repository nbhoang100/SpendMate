import { describe, expect, it } from '@jest/globals';

import type { PlannedNotification } from '@6pm/domain';
import { translatorFor } from '@6pm/i18n';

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
const reminders: PlannedNotification = {
  kind: 'reminders',
  id: 'owed-remind:2026-12-01',
  day: '2026-12-01',
  at: new Date(2026, 11, 1, 10),
  people: [{ key: 'linh', name: 'Linh', amount: 300_000 }],
};
const bill = (id: string, at: Date): NotificationRequest => ({
  id: `bill-remind:${id}:${at.toISOString().slice(0, 10)}`,
  kind: 'reminders',
  at,
  body: `Hoá đơn ${id}`,
  data: { billId: id },
});

describe('merging what to schedule', () => {
  it('keeps payday and reminders on their own days, words chosen, soonest first', () => {
    const requests = notificationRequestsOf({ planned: [reminders, payday], bills: [], words });
    expect(requests.map((r) => r.id)).toEqual(['payday:2026-11-30', 'owed-remind:2026-12-01']);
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
