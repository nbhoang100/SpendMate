
import {
  currencyOf,
  futureYouIn,
  joinedCycle,
  leadIncome,
  nextPay,
  occasionsOf,
  moneyInAsk,
  monthlyIncomeOf,
  newYearJarOf,
  nextNewYearWindow,
  paydayPreview,
  planReminders,
  type LocalDate,
  type LunarTradition,
  type PaydayPreview,
  type PlannedNotification,
  type WaitingMoney,
} from '@6pm/domain';

import { periodOf, waitingOf, type MoneySnapshot } from '../../data/money-store';
import type { NotificationSettings } from '../../data/notification-settings';
import { joinedAnswersOf, planCurrencyCode } from '../../data/plan-settings';

/** Money in that still needs classification. */
export function waitingMoneyOf(
  snapshot: MoneySnapshot,
  tradition: LunarTradition | null,
): WaitingMoney[] {
  const { plan } = snapshot;
  if (plan === null) return [];

  const jar = newYearJarOf(snapshot.pots);
  const window =
    tradition === null
      ? null
      : nextNewYearWindow(snapshot.today, tradition);

  return waitingOf(snapshot)
    .filter((s) => s.direction === 'in')
    .map((s): WaitingMoney => {
      const ask = moneyInAsk(
        {
          day: s.day,
          amount: s.amount,
          merchant: s.merchant,
          note: s.note,
          memo: s.memo,
          hint: s.moneyIn === 'refund' ? 'refund' : null,
        },
        {
          income: monthlyIncomeOf(plan),
          incomes: plan.incomes,
          anchor: plan.payday,
          cycle: snapshot.cycle,
          spends: [],
          owed: [],
          season: {
            window,
            jar:
              jar === null
                ? null
                : {
                    id: jar.id,
                    goal: jar.goal,
                    held: snapshot.potSaved[jar.id] ?? 0,
                  },
          },
        },
      );

      if (ask?.kind === 'pay' || ask?.kind === 'bonus') {
        return { kind: ask.kind, name: null };
      }

      if (ask?.kind === 'payback') {
        return {
          kind: 'payback',
          name: ask.name ?? null,
        };
      }

      return { kind: 'other', name: null };
    });
}

/** Payday notification and budget preview. */
export function paydayNoticeOf(
  snapshot: MoneySnapshot,
): {
  readonly on: LocalDate;
  readonly preview: PaydayPreview;
} | null {
  const { plan } = snapshot;

  if (plan === null) return null;

  if (plan.incomes !== undefined) {
    const lead = leadIncome(plan.incomes);

    if (lead === null) return null;

    if (lead.rhythm.kind !== 'monthly') {
      const joined = joinedCycle(
        snapshot.cycle,
        joinedAnswersOf(plan),
      );

      const pay = nextPay({
        today: snapshot.today,
        anchor: plan.payday,
        incomes: plan.incomes,
        bills: snapshot.bills,
        jars:
          futureYouIn(plan.futureYou, joined) +
          occasionsOf(
            snapshot.pots,
            snapshot.setAsideThisCycle,
          ),
        currency: currencyOf(planCurrencyCode(plan)),
        waitingFor: periodOf(snapshot)?.due ?? null,
      });

      return pay === null
        ? null
        : {
            on: pay.on,
            preview: {
              jars: pay.jars,
              daily: pay.daily,
              until: pay.until,
            },
          };
    }
  }

  if (plan.payday.kind === 'varies') return null;

  return {
    on: snapshot.cycle.payday,
    preview: paydayPreview({
      payday: snapshot.cycle.payday,
      rule: plan.payday,
      income: plan.income,
      futureYou: plan.futureYou,
      bills: snapshot.bills,
      pots: snapshot.pots,
      saved: snapshot.potSaved,
      currency: currencyOf(planCurrencyCode(plan)),
    }),
  };
}

export function paydayOf(
  snapshot: MoneySnapshot,
): PaydayPreview | null {
  return paydayNoticeOf(snapshot)?.preview ?? null;
}

/**
 * SpendMate does not nag anyone to log spending: payday and personal reminders only
 * (the close kind went in 6.0.7 stage 15, capture-quiet after 6.0.7).
 */
export function plannedNotifications(input: {
  readonly now: Date;
  readonly snapshot: MoneySnapshot;
  readonly settings: NotificationSettings;
}): PlannedNotification[] {
  const { snapshot } = input;
  return planReminders({
    now: input.now,
    on: input.settings.on,
    payday: paydayNoticeOf(snapshot)?.on ?? null,
    owed: [],
  });
}
