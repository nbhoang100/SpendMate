/**
 * The Lunar New Year season: Tết for those who keep it, Seollal for a phone in Korean and the
 * Spring Festival for one in Simplified Chinese. Each tradition has its own words
 * (`season.festival.*`, `season.envelope.*`); the rest take them as `{festival}`.
 */
export const enSeason = {
  'season.festival.tet': 'Tết',
  'season.festival.seollal': 'Seollal',
  'season.festival.chunjie': 'Chinese New Year',
  /** The money given in envelopes, as each tradition calls it: also the category's name. */
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'Sebaetdon',
  'season.envelope.chunjie': 'Red envelopes',

  'season.offer.later': 'Later',
  'season.offer.title': 'A jar for {festival}',
  'season.offer.kicker': {
    one: '{festival} · 1 week',
    other: '{festival} · {count} weeks',
  },
  'season.offer.perPay': {
    one: '{amount} on payday · 1 payday',
    other: '{amount} each payday · {count} paydays',
  },
  'season.offer.ask.gifts': 'Gifts home',
  'season.offer.ask.trip': 'The trip home',
  'season.offer.none': 'None',
  'season.offer.daily': 'Each day until {festival}',
  'season.offer.start': 'Start the {festival} jar',
} as const;
