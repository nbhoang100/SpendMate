/**
 * The cards for money that is not one salary (Money Reaches You, board 10): Days covered, the
 * fifth Friday, My shop's month, Paid thank you and My work year, with the companion's line on
 * each (story size only). Kickers and row labels are uppercased on the card. A card never names a
 * sender, and Paid thank you names only the client it thanks.
 */
export const enShareCardsIncome = {
  'shareCards.fifth.kickerWeekly': '{month} · paid every {weekday}',
  'shareCards.fifth.kickerFortnight': '{month} · paid every two weeks',
  'shareCards.fifth.titleWeekly': 'Five {weekday}s. I kept the fifth.',
  'shareCards.fifth.titleFortnight': 'Three paydays. I kept the third.',
  'shareCards.fifth.billsWhole4': 'Bills, whole by the 4th pay',
  'shareCards.fifth.billsWhole2': 'Bills, whole by the 2nd pay',
  'shareCards.fifth.daysInHand': 'Days in hand',
  'shareCards.fifth.keptWeekly': 'The fifth pay',
  'shareCards.fifth.keptFortnight': 'The third pay',

  'shareCards.shop.kicker': '{month} · {shop}',
  'shareCards.shop.myShop': 'My shop',
  'shareCards.shop.daysOpen': { one: '{count} day open', other: '{count} days open' },
  'shareCards.shop.titleSoldOut': '{open}. Sold out on {count}.',
  'shareCards.shop.titleSales': {
    one: '{open}, {count} sale caught.',
    other: '{open}, {count} sales caught.',
  },
  'shareCards.shop.best': 'Best day',
  'shareCards.shop.transfers': 'Transfers caught',
  'shareCards.shop.regulars': 'Regulars',
  'shareCards.shop.kept': 'Kept',

  'companion.coveredCard.soft': '{count} quiet days, and you’re fine.',
  'companion.coveredCard.cheeky': '{count} quiet days. Still fine.',
  'companion.coveredCard.roast': '{count} days of silence. Still standing.',
  'companion.coveredCard.plain': '{count} days since money came.',
  'companion.coveredCardNew.soft': 'That’s {count} days you don’t have to worry about.',
  'companion.coveredCardNew.cheeky': 'That’s {count} days sorted.',
  'companion.coveredCardNew.roast': '{count} days covered. Try not to blow it.',
  'companion.coveredCardNew.plain': 'Covered for {count} days.',
  'companion.fifthCard.soft': 'A {weekday} that asks nothing of you.',
  'companion.fifthCard.cheeky': 'A {weekday} with nowhere to be.',
  'companion.fifthCard.roast': 'A {weekday} you didn’t even need. Look at you.',
  'companion.fifthCard.plain': 'An extra {weekday}, kept.',
  'companion.shopCard.soft': '{weekday}s are kind to this shop.',
  'companion.shopCard.cheeky': '{weekday}s carry this shop.',
  'companion.shopCard.roast': '{weekday}s do all the work around here.',
  'companion.shopCard.plain': 'Best day of the week: {weekday}.',
  'companion.thanksCard.soft': 'The code found it. Nobody had to chase.',
  'companion.thanksCard.cheeky': 'Found it by the code. No chasing.',
  'companion.thanksCard.roast': 'Paid by the code. No awkward texts.',
  'companion.thanksCard.plain': 'Matched by the code.',
  'companion.workYearCard.soft': '{month} carried the year.',
  'companion.workYearCard.cheeky': '{month} did the heavy lifting.',
  'companion.workYearCard.roast': '{month} carried you. Say thanks.',
  'companion.workYearCard.plain': 'Busiest month: {month}.',
} as const;
