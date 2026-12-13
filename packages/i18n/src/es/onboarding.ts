import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// 6pm talks in the first person and says "tú". The close is "el cierre"; Future you is "tu yo del
// futuro"; payday is "el día de cobro". Siri's phrase is the Spanish App Shortcut phrase.
export const esOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.back': 'Atrás',
  'onboarding.continue': 'Continuar',

  'onboarding.income.sub':
    'Más o menos lo que te llega al mes, ya sin impuestos. Gira para ajustarlo.',
  'onboarding.income.daily': 'Unos {amount} al día, antes de facturas',
  'onboarding.income.currency': 'Contando en {currency} · Cambiar',
  'onboarding.income.hundredMillions': 'Cientos de millones de đồng',
  'onboarding.income.millions': 'Millones de đồng',
  'onboarding.income.hundreds': 'Cientos de miles',
  'onboarding.wheel.unit': 'De {amount} en {amount}',
  'onboarding.wheel.drag': 'Desliza una rueda',
  'onboarding.wheel.tap': 'Toca un número',
  'onboarding.wheel.type': 'Escribe el importe',
  'onboarding.payday.title': 'Día de cobro',
  'onboarding.payday.lastDay': 'Último día',
  'onboarding.payday.varies': 'Depende',
  'onboarding.payday.paidOnDay': 'Cobro el día {day} de cada mes',
  'onboarding.payday.lastDayNote': 'El último día de cada mes.',
  'onboarding.payday.variesNote':
    '¿Trabajas por tu cuenta o por turnos? La cifra de arriba se usa como estimación mensual. Cámbiala cuando quieras.',
  'onboarding.day.one': '{n}',
  'onboarding.day.two': '{n}',
  'onboarding.day.few': '{n}',
  'onboarding.day.other': '{n}',

  'onboarding.bills.rent.name': 'Alquiler',
  'onboarding.bills.power.name': 'Luz y agua',
  'onboarding.bills.phone.name': 'Móvil e internet',
  'onboarding.bills.millions': 'Millones',
  'onboarding.bills.hundreds': 'Cientos de miles',
  'onboarding.bills.tens': 'Decenas de miles',

  'onboarding.wallets.cash': 'Efectivo',

  'reminder.close.six': 'Son las seis. Hora de cerrar tu día.',
  'reminder.close.at': 'Son las {time}. Hora de cerrar tu día.',

  'onboarding.reveal.sincePayday': 'Desde el cobro del {date}, has gastado unos {amount}',
  'onboarding.reveal.sincePaydayEdit': 'Cambia lo gastado desde el cobro',
  'onboarding.reveal.sincePaydayHint': 'Sin contar facturas. Vale con algo aproximado.',
  'onboarding.reveal.sincePaydayDone': 'Hecho',
  'onboarding.reveal.futureAtPayday': 'Empezar con tu yo del futuro el día de cobro',
  'onboarding.reveal.futureAtPaydayNote':
    'Lo de este mes ya está gastado. Tu yo del futuro empieza el {date}.',

  'onboarding.category.food': 'Comida',
  'onboarding.category.drinks': 'Bebidas',
  'onboarding.category.transport': 'Transporte',
  'onboarding.category.groceries': 'Súper',
  'onboarding.category.shopping': 'Compras',
  'onboarding.category.fun': 'Ocio',
  'onboarding.category.health': 'Salud',
  'onboarding.category.home': 'Casa',
  'onboarding.category.family': 'Familia',
  'onboarding.category.gifts': 'Regalos',
};
