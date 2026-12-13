import * as Sentry from '@sentry/react-native';
import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';

import { surfaces } from '../../../modules/surfaces';
import { billPayments } from '../../data/bill-payments';
import { keepPhotoAt } from '../../data/device-photo-files';
import { startReadingCount } from '../../data/first-catch';
import { importInbox } from '../../data/inbox-import';
import { useMoneyActions, useMoneyStore } from '../../data/money-provider';
import { useI18n } from '../../i18n/i18n';
import { useHomeCurrency } from '../../money/use-money-format';
import { noteAlertsProven, primeAlertsProven } from '../capture/alerts-proven';
import { noteTestAlertArrived } from '../capture/test-alert';
import { setInboxRunner } from './inbox-runner';
import { nativeReach } from './native-reach';

const INBOX_SETTLE_MS = 200;

/**
 * Brings in what the share extension, Shortcuts intents and Android's bank alert listener left
 * in the App Group inbox: once the store has loaded, on every return to the foreground, and the
 * moment the native side signals a new file while the app is open. One run at a time; a request
 * made while one is queued joins it. No server is involved: alerts are saved exactly as the
 * phone read them.
 */
export function useInboxImport() {
  const store = useMoneyStore();
  const actions = useMoneyActions();
  const home = useHomeCurrency();
  const { language } = useI18n();
  const running = useRef<Promise<unknown>>(Promise.resolve());

  useEffect(() => {
    primeAlertsProven(store.db).catch(() => undefined);
  }, [store]);

  useEffect(() => {
    const native = surfaces;
    if (!native) return undefined;
    let queued: Promise<void> | null = null;
    const run = (): Promise<void> => {
      if (queued) return queued;
      const next = running.current
        .then(async () => {
          queued = null;
          await importInbox({
            store,
            actions,
            inbox: native,
            enrich: async (item) => item,
            testArrived: (item) => {
              noteTestAlertArrived(item.token, item.at);
              if (!nativeReach.alertListener) {
                void noteAlertsProven(store.db, item.at).catch(() => undefined);
              }
            },
            home: home.code,
            language,
            keepPhoto: keepPhotoAt,
            report: (message) => Sentry.captureMessage(message),
          });
          await billPayments(store).markCaught();
        })
        .catch((error: unknown) => {
          Sentry.captureException(error);
        });
      queued = next;
      running.current = next;
      return next;
    };
    void startReadingCount(store.db).catch(() => undefined);
    void run();
    setInboxRunner(() => run());
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') void run();
    });
    let settle: ReturnType<typeof setTimeout> | undefined;
    const heard = native.addListener?.('onInbox', () => {
      clearTimeout(settle);
      settle = setTimeout(() => void run(), INBOX_SETTLE_MS);
    });
    return () => {
      setInboxRunner(null);
      sub.remove();
      heard?.remove();
      clearTimeout(settle);
    };
  }, [store, actions, home, language]);
}
