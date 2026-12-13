import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const esPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'De un bote',
  'potsClose.ask.title': '¿Del bote {jar}?',
  'potsClose.ask.stays': 'Hoy sigue en {amount}',
  'potsClose.ask.yes': 'Sí, del bote',
  'potsClose.ask.no': 'No, cuenta para hoy',
  'potsClose.ask.allOfJar': 'Todo el bote',
  'potsClose.ask.tomorrow': 'Mañana',
  'potsClose.ask.yesPart': 'Sí, {amount} del bote',
  'potsClose.ask.noAll': 'No, cuenta todo',
  'potsClose.ready.full': '{jar} está lleno',
  'potsClose.ready.month': '{jar} es este mes',
  'potsClose.ready.of': '{saved} de {target}',
  'potsClose.ready.earlyWeeks': { one: 'una semana antes', other: '{count} semanas antes' },
  'potsClose.ready.earlyMonths': { one: 'un mes antes', other: '{count} meses antes' },
  'potsClose.ready.earlyDays': { one: 'un día antes', other: '{count} días antes' },
  'potsClose.ready.fromPayday': 'Desde el día de pago, cada día',
  'potsClose.ready.lovely': 'Genial',
  'potsClose.ready.share': 'Compartir',
  'potsClose.ready.line.other.soft': 'Listo cuando tú lo estés.',
  'potsClose.details.counts': 'Cuenta para hoy',
  'potsClose.details.claimNo': 'No',
  'potsClose.details.claimYes': 'Sí',
};
