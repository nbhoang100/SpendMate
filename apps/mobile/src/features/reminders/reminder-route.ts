import type { MoneySnapshot } from '../../data/money-store';

type Snapshot = Pick<MoneySnapshot, 'plan' | 'today' | 'closedDays'>;

/**
 * When a notification was delivered. iOS reports seconds since 1970 and Android milliseconds; any
 * delivery in this century reads as more than 10¹¹ only in milliseconds.
 */
export function deliveredAtOf(date: number): Date {
  return new Date(date < 1e11 ? date * 1000 : date);
}

/** Where a tapped notification leads, when it leads anywhere. */
export type NotificationRoute = '/pots' | '/settings';

/**
 * Where tapping a notification leads. Payday opens the jars, a bill reminder
 * opens Settings. Anything else (legacy close/owed/capture-quiet reminders,
 * the first catch, a phone not yet set up) just
 * opens the app where it was.
 */
export function routeForTappedNotification(
  identifier: string,
  _deliveredAt: Date,
  snapshot: Snapshot,
  _data: Readonly<Record<string, unknown>> = {},
): NotificationRoute | null {
  if (snapshot.plan === null) return null;
  // A fixed-bill reminder opens Settings, where bills and notification
  // preferences live.
  if (identifier.startsWith('bill-remind:')) return '/settings';
  if (identifier.startsWith('payday:')) return '/pots';
  // Owed reminders went with owed/split (6.0.7 stage 10): an old one just opens the app.
  if (identifier.startsWith('owed-remind:')) return null;
  // Capture-quiet reminders were removed after 6.0.7: an old one just opens the app.
  if (identifier.startsWith('capture-quiet:')) return null;
  return null;
}
