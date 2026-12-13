import { describe, expect, it } from '@jest/globals';

import type { ClosedDayRow } from '@6pm/domain';

import { DEFAULT_PLAN } from '../../data/plan-settings';
import { deliveredAtOf, routeForTappedNotification } from './reminder-route';

const closed = (day: string): ClosedDayRow => ({
  day,
  closedAt: `${day}T11:00:00.000Z`,
  late: false,
  spent: 0,
  line: 0,
  tomorrow: 0,
  note: null,
});
const open = { plan: DEFAULT_PLAN, today: '2026-10-11', closedDays: [closed('2026-10-09')] };
const tonight = 'close-reminder:2026-10-11';
const lastNight = 'close-reminder:2026-10-10';
const sixToday = new Date(2026, 9, 11, 18, 0);
const sixYesterday = new Date(2026, 9, 10, 18, 0);

describe('where the close reminder leads', () => {
  it('ignores legacy close reminders', () => {
    expect(routeForTappedNotification(tonight, sixToday, open)).toBeNull();
  });

  it('stays on the app when today is already closed', () => {
    const done = { ...open, closedDays: [closed('2026-10-11')] };
    expect(routeForTappedNotification(tonight, sixToday, done)).toBeNull();
  });

  it("ignores legacy reminders from earlier days", () => {
    expect(routeForTappedNotification(lastNight, sixYesterday, open)).toBeNull();
  });

  it("stays on the app when last night's reminder is tapped after that day was closed", () => {
    const done = { ...open, closedDays: [closed('2026-10-10')] };
    expect(routeForTappedNotification(lastNight, sixYesterday, done)).toBeNull();
  });

  it('ignores older repeating close reminders', () => {
    expect(routeForTappedNotification('close-reminder', sixYesterday, open)).toBeNull();
    expect(routeForTappedNotification('close-reminder', sixToday, open)).toBeNull();
  });

  it('stays on the app before a plan exists', () => {
    expect(routeForTappedNotification(tonight, sixToday, { ...open, plan: null })).toBeNull();
  });

  it('ignores notifications that lead nowhere of their own', () => {
    expect(routeForTappedNotification('something-else', sixToday, open)).toBeNull();
    expect(routeForTappedNotification('first-catch', sixToday, open)).toBeNull();
  });
});

describe('where the other notifications lead', () => {
  it('opens Settings from a bill reminder', () => {
    expect(routeForTappedNotification('bill-remind:bill-1:2026-12-14', sixToday, open)).toBe(
      '/settings',
    );
  });

  it('opens the jars from payday', () => {
    expect(routeForTappedNotification('payday:2026-10-31', sixToday, open)).toBe('/pots');
  });

  it('leads nowhere from an old owed reminder', () => {
    expect(
      routeForTappedNotification('owed-remind:2026-10-14', sixToday, open, { person: 'linh' }),
    ).toBeNull();
    expect(routeForTappedNotification('owed-remind:2026-10-14', sixToday, open)).toBeNull();
  });

  it('leads nowhere from a legacy capture-quiet reminder', () => {
    expect(routeForTappedNotification('capture-quiet:alert', sixToday, open)).toBeNull();
    expect(routeForTappedNotification('capture-quiet:applePay', sixToday, open)).toBeNull();
  });

  it('stays on the app before a plan exists', () => {
    const none = { ...open, plan: null };
    expect(routeForTappedNotification('payday:2026-10-31', sixToday, none)).toBeNull();
  });
});

describe('when a notification was delivered', () => {
  it('reads seconds (iOS) and milliseconds (Android) alike', () => {
    const at = Date.UTC(2026, 9, 11, 11, 0);
    expect(deliveredAtOf(at / 1000).getTime()).toBe(at);
    expect(deliveredAtOf(at).getTime()).toBe(at);
  });
});
