import type { Catalogue } from '../catalogue-types';
import { frMaxCodes } from './max-codes';
import { frBackup } from './backup';
import { frLock } from './lock';
import { frBanks } from './banks';
import { frCaptureAlerts } from './capture-alerts';
import { frCaptureWalk } from './capture-walk';
import { frCategories } from './categories';
import { frClose } from './close';
import { frCompanion } from './companion';
import { frCompanions } from './companions';
import { frDiary } from './diary';
import { frDuo } from './duo';
import { frExport } from './export';
import { frIntents } from './intents';
import { frLooks } from './looks';
import { frMoneyIn } from './money-in';
import { frPotsClose } from './pots-close';
import { frPotsPlan } from './pots-plan';
import { frPots } from './pots';
import { frNative } from './native';
import { frOnboarding } from './onboarding';
import { frPlan } from './plan';
import { frPrivacyAi } from './privacy-ai';
import { frReceiptEmail } from './receipt-email';
import { frScan } from './scan';
import { frShareExt } from './share-ext';
import { frSharing } from './sharing';
import { frShareCards } from './share-cards';
import { frShareCardsIncome } from './share-cards-income';
import { frSurfaces } from './surfaces';
import { frWidgets } from './widgets';
import { frToday } from './today';
import { frTravel } from './travel';
import { frWidgetsGuide } from './widgets-guide';
import { frFirstCatch } from './first-catch';
import { frCaptureLog } from './capture-log';
import { frSettingsPages } from './settings-pages';
import { frPhoto } from './photo';
import { frMoneyReaches } from './money-reaches';
import { frIncome } from './income';
import { frWork } from './work';
import { frImport } from './import';
import { frOwed } from './owed';
import { frNotifications } from './notifications';
import { frSeason } from './season';
import { importSketchEnglish, importSketchMomo } from '../en-import';

export { frAndroid } from './android';

/** French: every key of the English catalogue. */
import { frV2 } from './v2';

export const fr: Catalogue = {
  ...frMaxCodes,
  ...frOnboarding,
  ...frDiary,
  ...frPlan,
  ...frClose,
  ...frToday,
  ...frCategories,
  ...frScan,
  ...frBanks,
  ...frLooks,
  ...frCompanion,
  ...frBackup,
  ...frLock,
  ...frExport,
  ...frPrivacyAi,
  ...frNative,
  ...frSharing,
  ...frShareCards,
  ...frShareCardsIncome,
  ...frShareExt,
  ...frIntents,
  ...frCaptureWalk,
  ...frCaptureAlerts,
  ...frSurfaces,
  ...frWidgets,
  ...frReceiptEmail,
  ...frTravel,
  ...frCompanions,
  ...frWidgetsGuide,
  ...frDuo,
  ...frMoneyIn,
  ...frPotsClose,
  ...frPotsPlan,
  ...frPots,
  ...frFirstCatch,
  ...frCaptureLog,
  ...frSettingsPages,
  ...frPhoto,
  ...frMoneyReaches,
  ...frIncome,
  ...frWork,
  ...frImport,
  ...frOwed,
  ...importSketchMomo,
  ...frSeason,
  ...frNotifications,
  ...frV2,
};

/**
 * Texts French writes exactly as English does (names, codes, a word the language borrows),
 * beyond the list every language shares.
 */
export const frSameAsEnglish: readonly string[] = [
  ...importSketchEnglish,
  // Instagram's own word for its 9:16 posts.
  'Story',
  'App',
  'Apps',
  'Code',
  'Date',
  'Image',
  // 'Internet' is the word French uses too.
  'Internet',
  'Messages',
  'Millions',
  'Minute',
  'Note',
  'Notification',
  'Notification › Date',
  'Notifications',
  'Plan',
  'QR',
  // French spells 'photo' and 'transaction' the same as English.
  '📷 {count} photo',
  '📷 {count} photos',
  ', {count} photo',
  ', {count} photos',
  '{count} transaction',
  '{count} transactions',
  'Widgets',
  'million',
  '— SpendMate',
  '₫',
  '≈ {amount}',
];
