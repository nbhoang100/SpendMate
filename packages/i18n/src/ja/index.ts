import type { Catalogue } from '../catalogue-types';
import { jaMaxCodes } from './max-codes';
import { jaBackup } from './backup';
import { jaLock } from './lock';
import { jaBanks } from './banks';
import { jaCaptureAlerts } from './capture-alerts';
import { jaCaptureWalk } from './capture-walk';
import { jaCategories } from './categories';
import { jaClose } from './close';
import { jaCompanion } from './companion';
import { jaCompanions } from './companions';
import { jaDiary } from './diary';
import { jaDuo } from './duo';
import { jaExport } from './export';
import { jaIntents } from './intents';
import { jaLooks } from './looks';
import { jaMoneyIn } from './money-in';
import { jaPotsClose } from './pots-close';
import { jaPotsPlan } from './pots-plan';
import { jaPots } from './pots';
import { jaNative } from './native';
import { jaOnboarding } from './onboarding';
import { jaPlan } from './plan';
import { jaPrivacyAi } from './privacy-ai';
import { jaReceiptEmail } from './receipt-email';
import { jaScan } from './scan';
import { jaShareExt } from './share-ext';
import { jaSharing } from './sharing';
import { jaShareCards } from './share-cards';
import { jaShareCardsIncome } from './share-cards-income';
import { jaSurfaces } from './surfaces';
import { jaWidgets } from './widgets';
import { jaToday } from './today';
import { jaTravel } from './travel';
import { jaWidgetsGuide } from './widgets-guide';
import { jaFirstCatch } from './first-catch';
import { jaCaptureLog } from './capture-log';
import { jaSettingsPages } from './settings-pages';
import { jaPhoto } from './photo';
import { jaMoneyReaches } from './money-reaches';
import { jaIncome } from './income';
import { jaWork } from './work';
import { jaImport } from './import';
import { jaOwed } from './owed';
import { jaNotifications } from './notifications';
import { jaSeason } from './season';
import { importSketchEnglish, importSketchMomo } from '../en-import';

export { jaAndroid } from './android';

/** Japanese: every key of the English catalogue. */
import { jaV2 } from './v2';

export const ja: Catalogue = {
  ...jaMaxCodes,
  ...jaOnboarding,
  ...jaDiary,
  ...jaPlan,
  ...jaClose,
  ...jaToday,
  ...jaCategories,
  ...jaScan,
  ...jaBanks,
  ...jaLooks,
  ...jaCompanion,
  ...jaBackup,
  ...jaLock,
  ...jaExport,
  ...jaPrivacyAi,
  ...jaNative,
  ...jaSharing,
  ...jaShareCards,
  ...jaShareCardsIncome,
  ...jaShareExt,
  ...jaIntents,
  ...jaCaptureWalk,
  ...jaCaptureAlerts,
  ...jaSurfaces,
  ...jaWidgets,
  ...jaReceiptEmail,
  ...jaTravel,
  ...jaCompanions,
  ...jaWidgetsGuide,
  ...jaDuo,
  ...jaMoneyIn,
  ...jaPotsClose,
  ...jaPotsPlan,
  ...jaPots,
  ...jaFirstCatch,
  ...jaCaptureLog,
  ...jaSettingsPages,
  ...jaPhoto,
  ...jaMoneyReaches,
  ...jaIncome,
  ...jaWork,
  ...jaImport,
  ...jaOwed,
  ...importSketchMomo,
  ...jaSeason,
  ...jaNotifications,
  ...jaV2,
};

/**
 * Texts Japanese writes exactly as English does (names, codes, a word the language borrows),
 * beyond the list every language shares.
 */
export const jaSameAsEnglish: readonly string[] = [
  ...importSketchEnglish,
  'App',
  'Log to 6pm',
  'QR',
  '— SpendMate',
  '≈ {amount}',
];
