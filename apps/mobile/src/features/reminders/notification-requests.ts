import type { PlannedNotification } from '@6pm/domain';

import type { NotificationRequest } from './notification-schedule';
import { wordsFor, type WordsContext } from './notification-words';

/** iOS keeps 64 pending notifications in all; stay well under it. */
export const MAX_SCHEDULED = 60;

const dayOf = (at: Date): string =>
  `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;

/**
 * Everything to schedule, words chosen: the planned payday/capture reminders (already at most
 * one a day from `planReminders`) merged with the bill reminders. A bill reminder wins its day
 * over payday/capture, and at most one notification goes out each day. Soonest first, capped
 * under iOS's pending limit.
 */
export function notificationRequestsOf(input: {
  readonly planned: readonly PlannedNotification[];
  readonly bills: readonly NotificationRequest[];
  readonly words: WordsContext;
}): NotificationRequest[] {
  const byDay = new Map<string, NotificationRequest>();
  const offer = (request: NotificationRequest, wins: boolean) => {
    const day = dayOf(request.at);
    const known = byDay.get(day);
    if (known === undefined || (wins && known.kind !== 'reminders')) byDay.set(day, request);
  };
  for (const notice of input.planned) {
    offer(
      { id: notice.id, kind: notice.kind, at: notice.at, body: wordsFor(notice, input.words) },
      false,
    );
  }
  const bills = [...input.bills].sort(
    (a, b) => a.at.getTime() - b.at.getTime() || a.id.localeCompare(b.id),
  );
  for (const bill of bills) offer(bill, true);
  return [...byDay.values()]
    .sort((a, b) => a.at.getTime() - b.at.getTime() || a.id.localeCompare(b.id))
    .slice(0, MAX_SCHEDULED);
}
