import {
  alertSenderOf,
  inboxItemSchema,
  inboxItemToNewSpend,
  likelyCategoriesAt,
  sightingOfInboxItem,
  type InboxItem,
  type InboxKept,
  type InboxPaid,
  type InboxSpend,
  type InboxTest,
  type SecondReadOutcome,
  type SightingChannel,
} from '@6pm/domain';
import type { Language } from '@6pm/i18n';

import { billPayments } from './bill-payments';
import { noteReceiptRead } from './first-catch';
import { namedBefore } from './named-before';
import type { moneyActions } from './money-actions';
import type { MoneyStore } from './money-store';
import { stampOnArrival } from './work-actions';
import { workOf } from './work-money';
import { seedStarterCategories } from './onboarding';

export interface InboxImportDeps {
  readonly store: MoneyStore;
  readonly actions: ReturnType<typeof moneyActions>;
  /** Adds what can be learned about a shared receipt before it is saved (the payee's name). */
  readonly enrich: (item: InboxSpend) => Promise<InboxSpend>;
  /**
   * The home currency the app counts in now (ISO 4217); đồng when not given. An item counted in
   * another is kept as a foreign amount, priced when its rate arrives.
   */
  readonly home?: string;
  /**
   * The app's language (the phone's, unless one was picked in Settings): a catch that arrives
   * before onboarding has made the starter categories makes them, named in it.
   */
  readonly language?: Language;
  /** The App Group inbox files left by share/intents/Android listener. */
  readonly inbox?: InboxSource;
  /** Told a self-sent test alert arrived; never saved as money. */
  readonly testArrived?: (item: InboxTest) => void;
  /** Told when a file is dropped; never given the file's content. */
  readonly report?: (message: string) => void;
  /** Keeps a shared receipt photo as the saved spend's photo. */
  readonly keepPhoto?: (from: string, to: string) => Promise<void>;
}

export interface InboxSource {
  readInbox(): Promise<
    readonly { readonly id: string; readonly json: string; readonly photo?: string }[]
  >;
  removeInbox(ids: readonly string[]): Promise<void>;
}

export interface InboxImportResult {
  readonly saved: number;
  readonly removed: number;
}

function parseJson(json: string): unknown {
  try {
    return JSON.parse(json) as unknown;
  } catch {
    return null;
  }
}

function fromUnknownApp(item: InboxItem): boolean {
  const words =
    item.kind === 'unread'
      ? item.alertWords
      : item.kind === 'heard'
        ? item.words
        : item.kind === 'spend' && item.source === 'alert'
          ? (item.alertWords ?? item.words)
          : undefined;
  return words !== undefined && alertSenderOf(words.app, []) === 'other';
}

function withoutAlertWords(item: InboxSpend): InboxSpend {
  const { alertWords: _alertWords, ...rest } = item;
  return rest;
}

async function markPaid(deps: InboxImportDeps, item: InboxPaid): Promise<boolean> {
  const row = await deps.store.tables.spends.get(item.spendId);
  if (row?.status !== 'pending') return false;
  await deps.actions.update(row.id, { status: 'kept' });
  return true;
}

async function markKept(deps: InboxImportDeps, item: InboxKept): Promise<boolean> {
  const own = await deps.store.tables.spends.get(item.spendId);
  const merged = own
    ? []
    : await deps.store.db.getAllAsync<{ spend_id: string }>(
        'SELECT spend_id FROM spend_sightings WHERE capture_id = ? LIMIT 1',
        [item.spendId],
      );
  const into = merged[0]?.spend_id;
  const row = own ?? (into ? await deps.store.tables.spends.get(into) : null);
  if (row?.status !== 'caught') return false;
  await deps.actions.update(row.id, { status: 'kept' });
  return true;
}

/**
 * Imports everything extensions left in the App Group inbox, oldest first as the native side
 * returns it. Spends go through saveInboxSpend/ingest, so the same file, message, tap or receipt
 * twice is deduped there. A file (and its photo) is removed only after its item was handled;
 * unknown-app alerts and unread alerts are dropped without saving their words (there is no
 * server second reader in SpendMate, so an unread alert can never become readable later).
 */
export async function importInbox(deps: InboxImportDeps): Promise<InboxImportResult> {
  const inbox = deps.inbox;
  if (!inbox) return { saved: 0, removed: 0 };
  const report = deps.report ?? (() => undefined);
  let saved = 0;
  let removed = 0;
  const remove = async (id: string) => {
    await inbox.removeInbox([id]);
    removed += 1;
  };
  const files = await inbox.readInbox();
  for (const file of files) {
    const parsed = inboxItemSchema.safeParse(parseJson(file.json));
    if (!parsed.success) {
      report('inbox: dropped a file that is not a known inbox item');
      await remove(file.id);
      continue;
    }
    const item = parsed.data;
    if (fromUnknownApp(item)) {
      report('inbox: dropped an alert from an app that is not a bank or wallet');
      await remove(file.id);
      continue;
    }
    if (item.kind === 'paid') {
      if (await markPaid(deps, item)) saved += 1;
    } else if (item.kind === 'kept') {
      if (await markKept(deps, item)) saved += 1;
    } else if (item.kind === 'heard') {
      deps.actions.hear(item);
    } else if (item.kind === 'test') {
      deps.testArrived?.(item);
    } else if (item.kind === 'unread') {
      deps.actions.hear({
        v: 1,
        id: item.id,
        kind: 'heard',
        at: item.at,
        bank: item.bank,
        skipped: 'unread',
        words: item.alertWords,
      });
    } else {
      const spendId = await saveInboxSpend(deps, withoutAlertWords(item));
      if (spendId !== null) {
        saved += 1;
        if (file.photo && deps.keepPhoto) {
          const keep = deps.keepPhoto;
          try {
            await deps.actions.attachPhoto(
              spendId,
              async (to) => {
                await keep(file.photo as string, to);
                return true;
              },
              true,
            );
          } catch {
            report('inbox: a capture photo could not be kept');
          }
        }
      }
    }
    await remove(file.id);
  }
  await billPayments(deps.store).markCaught();
  return { saved, removed };
}

/**
 * What the second reader made of one alert: the item to save in place of the phone's (or, for an
 * alert the phone could not read, the payment found in it), or no money that moved. An alert with
 * no answer was not read: a caught one is saved as the phone read it, an unread one waits.
 */
export type AlertSecondRead =
  { readonly kind: 'spend'; readonly item: InboxSpend } | { readonly kind: 'none' };

/**
 * One import's second readings: the answers by item id, and what became of each alert the reader
 * was given (`outcomes`), which goes to the capture log and decides nothing.
 */
export interface AlertSecondReads {
  readonly answers: ReadonlyMap<string, AlertSecondRead>;
  readonly outcomes: ReadonlyMap<string, SecondReadOutcome>;
}


/** How long an alert the phone could not read waits for the second reader before it is let go. */
export const UNREAD_ALERT_WAIT_MS = 48 * 60 * 60_000;

/**
 * Saves one captured spend through `ingest`: never twice (the same message, a repeat
 * tap or the same receipt again is skipped, and null returned), named first when it is a receipt,
 * then filed and captured with the duplicate merge. Returns the spend it was saved as (the one it
 * merged into, when it did). Scan saves the receipts it reads through here too, as `receiptPhoto`.
 * A bank alert's `secondRead` is what became of its second reading, kept by the capture log.
 */
export async function saveInboxSpend(
  deps: Pick<InboxImportDeps, 'store' | 'actions' | 'enrich' | 'home' | 'language'>,
  incoming: InboxSpend,
  channel?: SightingChannel,
  secondRead?: SecondReadOutcome,
): Promise<string | null> {
  const { store, actions } = deps;
  let item = incoming;
  // A bank alert's payee the person named before is called what they called it, and filed where
  // they filed it.
  const named = async (alert: InboxSpend): Promise<InboxSpend> => {
    if (alert.source !== 'alert') return alert;
    const before = await namedBefore(store.db, alert.merchant, store.getSnapshot().today).catch(
      () => null,
    );
    if (!before) return alert;
    const filed = store.getSnapshot().categories.some((c) => c.id === before.categoryId);
    return {
      ...alert,
      merchant: before.merchant,
      categoryId: filed ? before.categoryId : alert.categoryId,
    };
  };
  const sighting = sightingOfInboxItem(incoming, channel);
  const { step, capture } = await actions.ingest({
    sighting,
    handed: incoming,
    message: incoming,
    ...(secondRead !== undefined ? { secondRead } : {}),
    inbox: {
      item: incoming,
      // The first catch can land while onboarding is still open, before it has made the categories.
      ready: async () => {
        const language = deps.language;
        if (!language || store.getSnapshot().categories.length > 0) return;
        await store.exclusive(async () => {
          if (await seedStarterCategories(store, language)) {
            await store.loadInTurn(store.getSnapshot().today);
          }
        });
      },
    },
    spend: async () => {
      const snap = store.getSnapshot();
      item = incoming.source === 'shared' ? await deps.enrich(incoming) : await named(incoming);
      const categoryIds = new Set(snap.categories.map((c) => c.id));
      const likely = likelyCategoriesAt(new Date(item.at).getHours()).map((n) => n.toLowerCase());
      return inboxItemToNewSpend(item, {
        ruleCategoryId: await actions.ruleCategory(item.merchant).catch(() => null),
        fallbackCategoryId:
          snap.categories.find((c) => likely.includes(c.id))?.id ??
          snap.categories[0]?.id ??
          'food',
        categoryIds,
        ...(deps.home ? { home: deps.home } : {}),
        // Work's banks say whether money in is work, so it keeps the bank it came into.
        ...(workOf(snap) === null ? {} : { walletIn: true }),
      });
    },
  });
  if (!capture) return null;
  // A new payment or money in, for someone with work money, is inked as work when it is known to
  // be; a refund, a reversal or an own transfer is what capture said it is, never takings.
  if (step === 'newRow' && sighting.what !== 'refund' && capture.row.moneyIn !== 'refund') {
    await stampOnArrival(store, actions, capture.row);
  }
  if (!capture.merged && item.source === 'shared') {
    await noteReceiptRead(store.db, capture.row, item.receipt);
  }
  return capture.row.id;
}

