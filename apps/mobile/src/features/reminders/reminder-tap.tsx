import { useRootNavigationState, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';

import { useMoney } from '../../data/money-provider';
import { deliveredAtOf, routeForTappedNotification } from './reminder-route';

/**
 * Tapping a notification opens where it leads (`routeForTappedNotification`), whether SpendMate
 * was running or was started by the tap: payday the jars; a way gone quiet its set-up. Waits for
 * the navigator, so a launch from the notification does not navigate before it exists.
 */
export function ReminderTap() {
  const router = useRouter();
  const ready = useRootNavigationState()?.key != null;
  const snapshot = useMoney();
  const latest = useRef({ snapshot });
  latest.current = { snapshot };

  useEffect(() => {
    if (!ready) return;
    let gone = false;
    let stop = () => {};
    // The same tap can arrive as the stored launch response and as an event; open it once.
    const seen = new Set<string>();
    import('expo-notifications')
      .then((Notifications) => {
        if (gone) return;
        const open = (response: {
          readonly actionIdentifier: string;
          readonly notification: {
            readonly date: number;
            readonly request: {
              readonly identifier: string;
              readonly content: { readonly data?: Record<string, unknown> | null };
            };
          };
        }) => {
          if (response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
          const { identifier } = response.notification.request;
          const key = `${identifier}@${response.notification.date}`;
          if (seen.has(key)) return;
          seen.add(key);
          const { snapshot: current } = latest.current;
          const deliveredAt = deliveredAtOf(response.notification.date);
          const data = response.notification.request.content.data ?? {};
          const route = routeForTappedNotification(identifier, deliveredAt, current, data);
          if (route !== null) router.push(route);
        };
        const sub = Notifications.addNotificationResponseReceivedListener(open);
        stop = () => sub.remove();
        const launch = Notifications.getLastNotificationResponse();
        if (launch) {
          Notifications.clearLastNotificationResponse();
          open(launch);
        }
      })
      .catch(() => undefined);
    return () => {
      gone = true;
      stop();
    };
  }, [ready, router]);

  return null;
}
