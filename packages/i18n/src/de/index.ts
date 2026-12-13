import type { Catalogue } from '../catalogue-types';
import { deMaxCodes } from './max-codes';
import { deBackup } from './backup';
import { deLock } from './lock';
import { deBanks } from './banks';
import { deCaptureAlerts } from './capture-alerts';
import { deCaptureWalk } from './capture-walk';
import { deCategories } from './categories';
import { deClose } from './close';
import { deCompanion } from './companion';
import { deCompanions } from './companions';
import { deDiary } from './diary';
import { deDuo } from './duo';
import { deExport } from './export';
import { deIntents } from './intents';
import { deLooks } from './looks';
import { deMoneyIn } from './money-in';
import { dePotsClose } from './pots-close';
import { dePotsPlan } from './pots-plan';
import { dePots } from './pots';
import { deNative } from './native';
import { deOnboarding } from './onboarding';
import { dePlan } from './plan';
import { dePrivacyAi } from './privacy-ai';
import { deReceiptEmail } from './receipt-email';
import { deScan } from './scan';
import { deShareExt } from './share-ext';
import { deSharing } from './sharing';
import { deShareCards } from './share-cards';
import { deShareCardsIncome } from './share-cards-income';
import { deSurfaces } from './surfaces';
import { deWidgets } from './widgets';
import { deToday } from './today';
import { deTravel } from './travel';
import { deWidgetsGuide } from './widgets-guide';
import { deFirstCatch } from './first-catch';
import { deCaptureLog } from './capture-log';
import { deSettingsPages } from './settings-pages';
import { dePhoto } from './photo';
import { deMoneyReaches } from './money-reaches';
import { deIncome } from './income';
import { deWork } from './work';
import { deImport } from './import';
import { deOwed } from './owed';
import { deNotifications } from './notifications';
import { deSeason } from './season';
import { importSketchEnglish, importSketchMomo } from '../en-import';

export { deAndroid } from './android';

/** German: every key of the English catalogue. */
import { deV2 } from './v2';

export const de: Catalogue = {
  ...deMaxCodes,
  ...deOnboarding,
  ...deDiary,
  ...dePlan,
  ...deClose,
  ...deToday,
  ...deCategories,
  ...deScan,
  ...deBanks,
  ...deLooks,
  ...deCompanion,
  ...deBackup,
  ...deLock,
  ...deExport,
  ...dePrivacyAi,
  ...deNative,
  ...deSharing,
  ...deShareCards,
  ...deShareCardsIncome,
  ...deShareExt,
  ...deIntents,
  ...deCaptureWalk,
  ...deCaptureAlerts,
  ...deSurfaces,
  ...deWidgets,
  ...deReceiptEmail,
  ...deTravel,
  ...deCompanions,
  ...deWidgetsGuide,
  ...deDuo,
  ...deMoneyIn,
  ...dePotsClose,
  ...dePotsPlan,
  ...dePots,
  ...deFirstCatch,
  ...deCaptureLog,
  ...deSettingsPages,
  ...dePhoto,
  ...deMoneyReaches,
  ...deIncome,
  ...deWork,
  ...deImport,
  ...deOwed,
  ...importSketchMomo,
  ...deSeason,
  ...deNotifications,
  ...deV2,
};

/**
 * Texts German writes exactly as English does (names, codes, a word the language borrows),
 * beyond the list every language shares.
 */
export const deSameAsEnglish: readonly string[] = [
  ...importSketchEnglish,
  // Instagram's own word for its 9:16 posts.
  'Story',
  'Alipay',
  'App',
  'Apps',
  'Automation',
  'Automation → Wallet',
  // The currency name is spelled the same in German.
  'Euro',
  // 'Internet' is the word German uses too.
  'Internet',
  'Backup',
  'Bank',
  'Details',
  'Log to 6pm',
  'Minute',
  'PayPay',
  'Plan',
  'Status',
  'Taiwan Pay',
  // 'Trend' and 'Limit' are the words German uses too.
  'Trend',
  'Limit',
  'Wallet',
  'WeChat Pay',
  'Widgets',
];
