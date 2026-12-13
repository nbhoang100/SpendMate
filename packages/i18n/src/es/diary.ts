import type { Entry } from '../catalogue-types';
import type { enDiary } from '../en-diary';

// Month names are lowercase in Spanish, so "{month} you" becomes "tu yo de {month}" mid-sentence.
export const esDiary: { readonly [Key in keyof typeof enDiary]: Entry } = {
  'diary.title': 'Diario',
  'diary.places.visits': { one: '{count} visita', other: '{count} visitas' },
  'diary.zine.kicker': 'DIARIO DEL DINERO · N.º {no}',
  'diary.zine.headline.spare': 'Terminaste {month} con {amount} de sobra.',
  'diary.zine.headline.overPaid':
    'Un poco por encima del plan, y aun así tu yo futuro cobró primero.',
  'diary.zine.headline.over': 'Un poco por encima del plan. El mes que viene empieza de cero.',
  'diary.zine.stamp': 'CERRADO',
  'diary.zine.spent': 'Gastado',
  'diary.zine.spentSub': 'el plan era {plan}',
  'diary.zine.futureYou': 'Tu yo futuro',
  'diary.zine.futureYouSub': '{total} en total',
  'diary.zine.under': 'Por debajo de tu línea',
  'diary.zine.underSub': 'de {closed} cerrados',
  'diary.zine.run': 'Mejor racha',
  'diary.zine.days': { one: '{count} día', other: '{count} días' },
  'diary.zine.places': 'ADÓNDE FUE',
  'diary.zine.quiet': 'EL DÍA MÁS TRANQUILO',
  'diary.zine.big': 'EL DÍA MÁS GORDO',
  'diary.zine.every': 'CADA DÍA QUE CERRASTE',
  'diary.zine.note.spare': 'Tu yo de {month} fue constante. Tu yo de {next}, sigue así.',
  'diary.zine.note.over':
    'En {month} se nos fue un poco la mano. Tu yo de {next}: esto lo sacamos.',
  'diary.zine.signoff': '— con cariño, SpendMate',
  'diary.zine.share': 'COMPARTE TU MES',
  'diary.zine.shareBrand': 'SpendMate · DIARIO DEL DINERO',
  'diary.zine.shareDays': 'días cerrados a las SpendMate',
  'diary.zine.shareSpent': 'Gastado {spent} de un plan de {plan}',
  'diary.zine.shareUnder': '{pct}% de los días por debajo de mi línea',
  'diary.zine.shareFooter': 'CIERRA TU DÍA · SpendMate',
  'diary.zine.showAmounts': 'Mostrar importes',
  'diary.zine.showAmountsSub': 'Desactivado de serie. El dinero es cosa tuya.',
  'diary.fromJar': 'Del frasco {jar}',
  'diary.receipt.open': 'Recibo del {date}, total {total}',
  'diary.receipt.openHint': 'Abre el día para cambiar o borrar lo que tiene',
};
