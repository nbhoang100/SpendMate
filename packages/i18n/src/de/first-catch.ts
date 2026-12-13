import type { Entry } from '../catalogue-types';
import type { enFirstCatch } from '../en-first-catch';

export const deFirstCatch: { readonly [Key in keyof typeof enFirstCatch]: Entry } = {
  'firstCatch.slip.no': 'Nr. {no}',
  'firstCatch.slip.stamp': 'ERFASST',
  'firstCatch.slip.toYourself': 'An dich selbst',
  'firstCatch.slip.moneyIn': 'Einnahme',
  'firstCatch.slip.note.alert': 'Gelesen aus einer Mitteilung von {bank}',
  'firstCatch.slip.note.alertPlain': 'Gelesen aus einer Bankmitteilung',
  'firstCatch.slip.note.shared': 'Gelesen aus deinem geteilten Beleg, auf diesem Handy',
  'firstCatch.slip.note.applePay': 'Erfasst bei einer Wallet-Zahlung über Kurzbefehle',
  'firstCatch.slip.note.email': 'Gelesen aus einer weitergeleiteten E-Mail',
  'firstCatch.slip.note.qr': 'Gelesen aus dem gescannten Code',
  'firstCatch.slip.notCounted': '{note} · zählt nicht',
  'firstCatch.fix.access': 'Zugriff prüfen',
  'companion.firstCatch.soft': 'So kommen ab jetzt alle an. Um sechs sagst du nur noch Ja.',
  'companion.firstCatch.cheeky': 'Eins geschafft. Der Rest kommt von allein. Um sechs nur nicken.',
  'companion.firstCatch.roast':
    'Siehst du? Null Aufwand. Um sechs Ja sagen. Das schaffst sogar du.',
  'companion.firstCatch.plain': 'Erfasst. Die anderen kommen genauso.',
  'companion.firstCatchWaiting.soft': 'Ich sehe noch nichts. Lässt du mich rein?',
  'companion.firstCatchWaiting.cheeky': 'Bei mir ist noch nichts angekommen. Lässt du mich rein?',
  'companion.firstCatchWaiting.roast': 'Ich bewache hier ein leeres Postfach. Lässt du mich rein?',
  'companion.firstCatchWaiting.plain': 'Noch nichts erfasst.',

  'testAlert.send': 'Testmitteilung senden',
  'testAlert.sent': 'Gesendet. Ich warte, bis sie ankommt…',
  'testAlert.works': 'Es klappt. Echte Bankmitteilungen kommen genauso an.',
  'testAlert.nothing': 'Nichts angekommen. Prüf, ob SpendMate noch Benachrichtigungszugriff hat.',
  'testAlert.nothingShortcut':
    'Nichts angekommen. Prüf in Kurzbefehle, ob die Automation eingeschaltet ist und SpendMate bei ihren Apps steht.',
  'testAlert.blocked': 'SpendMate darf keine Mitteilungen senden, deshalb kann der Test nicht raus.',
  'testAlert.failed': 'Der Test konnte nicht gesendet werden. Versuch es noch einmal.',
  'testAlert.retry': 'Erneut senden',
  'testAlert.notice.title': 'SpendMate · Testmitteilung',
  'testAlert.notice.body': 'Test: {amount} bezahlt. Das ist keine echte Zahlung.',
  'testAlert.channel': 'Testmitteilungen',
  'testAlert.slip.note': 'Nur ein Test, keine Zahlung. Nichts wurde eingetragen.',
  'testAlert.firstTry':
    'Nichts angekommen. Nach einer Installation oder einem Update verpasst das iPhone manchmal den ersten Versuch. Schick ihn einfach noch mal.',
  'testAlert.stillNothing':
    'Immer noch nichts? Prüf in Kurzbefehle, ob Automation an ist und SpendMate bei den Apps steht.',
};
