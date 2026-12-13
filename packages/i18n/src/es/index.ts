import type { Catalogue } from '../catalogue-types';
import { esMaxCodes } from './max-codes';
import { esBackup } from './backup';
import { esLock } from './lock';
import { esBanks } from './banks';
import { esCaptureAlerts } from './capture-alerts';
import { esCaptureWalk } from './capture-walk';
import { esCategories } from './categories';
import { esClose } from './close';
import { esCompanion } from './companion';
import { esCompanions } from './companions';
import { esDiary } from './diary';
import { esDuo } from './duo';
import { esExport } from './export';
import { esIntents } from './intents';
import { esLooks } from './looks';
import { esMoneyIn } from './money-in';
import { esPotsClose } from './pots-close';
import { esPotsPlan } from './pots-plan';
import { esPots } from './pots';
import { esNative } from './native';
import { esOnboarding } from './onboarding';
import { esPlan } from './plan';
import { esPrivacyAi } from './privacy-ai';
import { esReceiptEmail } from './receipt-email';
import { esScan } from './scan';
import { esShareExt } from './share-ext';
import { esSharing } from './sharing';
import { esShareCards } from './share-cards';
import { esShareCardsIncome } from './share-cards-income';
import { esSurfaces } from './surfaces';
import { esWidgets } from './widgets';
import { esToday } from './today';
import { esTravel } from './travel';
import { esWidgetsGuide } from './widgets-guide';
import { esFirstCatch } from './first-catch';
import { esCaptureLog } from './capture-log';
import { esSettingsPages } from './settings-pages';
import { esPhoto } from './photo';
import { esMoneyReaches } from './money-reaches';
import { esIncome } from './income';
import { esWork } from './work';
import { esImport } from './import';
import { esOwed } from './owed';
import { esNotifications } from './notifications';
import { esSeason } from './season';
import { importSketchEnglish, importSketchMomo } from '../en-import';

export { esAndroid } from './android';

/** Spanish: every key of the English catalogue. */
import { esV2 } from './v2';

export const es: Catalogue = {
  ...esMaxCodes,
  ...esOnboarding,
  ...esDiary,
  ...esPlan,
  ...esClose,
  ...esToday,
  ...esCategories,
  ...esScan,
  ...esBanks,
  ...esLooks,
  ...esCompanion,
  ...esBackup,
  ...esLock,
  ...esExport,
  ...esPrivacyAi,
  ...esNative,
  ...esSharing,
  ...esShareCards,
  ...esShareCardsIncome,
  ...esShareExt,
  ...esIntents,
  ...esCaptureWalk,
  ...esCaptureAlerts,
  ...esSurfaces,
  ...esWidgets,
  ...esReceiptEmail,
  ...esTravel,
  ...esCompanions,
  ...esWidgetsGuide,
  ...esDuo,
  ...esMoneyIn,
  ...esPotsClose,
  ...esPotsPlan,
  ...esPots,
  ...esFirstCatch,
  ...esCaptureLog,
  ...esSettingsPages,
  ...esPhoto,
  ...esMoneyReaches,
  ...esIncome,
  ...esWork,
  ...esImport,
  ...esOwed,
  ...importSketchMomo,
  ...esSeason,
  ...esNotifications,
  ...esV2,
};

/**
 * Texts Spanish writes exactly as English does (names, codes, a word the language borrows),
 * beyond the list every language shares.
 */
export const esSameAsEnglish: readonly string[] = [
  ...importSketchEnglish,
  'App',
  'Apps',
  // 'Internet' is the word Spanish uses too.
  'Internet',
  'Log to 6pm',
  'No',
  'Personal',
  'Plan',
  'Widgets',
];
