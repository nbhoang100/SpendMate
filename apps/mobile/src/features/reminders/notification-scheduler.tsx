import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { useMoney } from '../../data/money-provider';
import { useI18n } from '../../i18n/i18n';
import { useMoneyFormat } from '../../money/use-money-format';
import { channelNames } from '../onboarding/close-reminder';
import { billReminderRequests } from './bill-reminders';
import { paydayOf, plannedNotifications } from './notification-inputs';
import { useNotificationSettings } from './notification-prefs';
import { notificationRequestsOf } from './notification-requests';
import { cancelNotifications, scheduleNotifications } from './notification-schedule';
import { toneOf } from './notification-words';
import { refreshReminderPermission, useReminderPermission } from './reminder-permission';

/**
 * Keeps the phone's scheduled notifications matching the plan: rebuilt whole on launch, on
 * coming back to the foreground, and whenever the data, the switches or the language change.
 * Nothing is scheduled until the phone allows notifications (asked in context: onboarding and
 * the Settings switch); without permission everything of ours is taken back, legacy close and
 * capture-quiet reminders included. Renders nothing.
 */
export function NotificationScheduler() {
  const snapshot = useMoney();
  const { settings } = useNotificationSettings();
  const permission = useReminderPermission();
  const { t, dayMonth, language } = useI18n();
  const money = useMoneyFormat();
  const signature = useRef<string | null>(null);
  const foregrounds = useRef(0);
  const [, setForegrounds] = useState(0);
  const bump = useRef(() => undefined);
  bump.current = () => {
    foregrounds.current += 1;
    signature.current = null;
    setForegrounds((n) => n + 1);
  };

  useEffect(() => {
    void refreshReminderPermission();
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      void refreshReminderPermission();
      bump.current();
    });
    return () => sub.remove();
  }, []);

  useEffect(() => {
    if (settings === null || permission === null) return;
    let live = true;
    void (async () => {
      if (permission !== 'granted') {
        if (signature.current !== 'off') {
          signature.current = 'off';
          await cancelNotifications().catch(() => undefined);
        }
        return;
      }
      const now = new Date();
      const planned = plannedNotifications({ now, snapshot, settings });
      const requests = notificationRequestsOf({
        planned,
        bills: billReminderRequests({
          now,
          snapshot,
          settings,
          language,
          formatAmount: (amount) => money.short(amount),
        }),
        words: {
          t,
          dayMonth,
          money,
          tone: toneOf(snapshot.plan),
          amounts: settings.amounts,
          payday: paydayOf(snapshot),
        },
      });
      const next = JSON.stringify([
        language,
        settings,
        requests.map((r) => [r.id, r.at.toISOString(), r.body]),
      ]);
      if (!live || next === signature.current) return;
      signature.current = next;
      await scheduleNotifications(requests, channelNames(language)).catch(() => undefined);
    })();
    return () => {
      live = false;
    };
  }, [snapshot, settings, permission, t, dayMonth, language, money, foregrounds.current]);

  return null;
}
