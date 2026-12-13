import type { Catalogue } from '../catalogue-types';
import { idMaxCodes } from './max-codes';
import { idBackup } from './backup';
import { idLock } from './lock';
import { idBanks } from './banks';
import { idCaptureAlerts } from './capture-alerts';
import { idCaptureWalk } from './capture-walk';
import { idCategories } from './categories';
import { idClose } from './close';
import { idCompanion } from './companion';
import { idCompanions } from './companions';
import { idDiary } from './diary';
import { idDuo } from './duo';
import { idExport } from './export';
import { idIntents } from './intents';
import { idLooks } from './looks';
import { idMoneyIn } from './money-in';
import { idPotsClose } from './pots-close';
import { idPotsPlan } from './pots-plan';
import { idPots } from './pots';
import { idNative } from './native';
import { idOnboarding } from './onboarding';
import { idPlan } from './plan';
import { idPrivacyAi } from './privacy-ai';
import { idReceiptEmail } from './receipt-email';
import { idScan } from './scan';
import { idShareExt } from './share-ext';
import { idSharing } from './sharing';
import { idShareCards } from './share-cards';
import { idShareCardsIncome } from './share-cards-income';
import { idSurfaces } from './surfaces';
import { idWidgets } from './widgets';
import { idToday } from './today';
import { idTravel } from './travel';
import { idWidgetsGuide } from './widgets-guide';
import { idFirstCatch } from './first-catch';
import { idCaptureLog } from './capture-log';
import { idSettingsPages } from './settings-pages';
import { idPhoto } from './photo';
import { idMoneyReaches } from './money-reaches';
import { idIncome } from './income';
import { idWork } from './work';
import { idImport } from './import';
import { idOwed } from './owed';
import { idNotifications } from './notifications';
import { idSeason } from './season';
import { importSketchEnglish, importSketchMomo } from '../en-import';

export { idAndroid } from './android';

/** Indonesian: every key of the English catalogue. */
import { idV2 } from './v2';

export const id: Catalogue = {
  ...idMaxCodes,
  ...idOnboarding,
  ...idDiary,
  ...idPlan,
  ...idClose,
  ...idToday,
  ...idCategories,
  ...idScan,
  ...idBanks,
  ...idLooks,
  ...idCompanion,
  ...idBackup,
  ...idLock,
  ...idExport,
  ...idPrivacyAi,
  ...idNative,
  ...idSharing,
  ...idShareCards,
  ...idShareCardsIncome,
  ...idShareExt,
  ...idIntents,
  ...idCaptureWalk,
  ...idCaptureAlerts,
  ...idSurfaces,
  ...idWidgets,
  ...idReceiptEmail,
  ...idTravel,
  ...idCompanions,
  ...idWidgetsGuide,
  ...idDuo,
  ...idMoneyIn,
  ...idPotsClose,
  ...idPotsPlan,
  ...idPots,
  ...idFirstCatch,
  ...idCaptureLog,
  ...idSettingsPages,
  ...idPhoto,
  ...idMoneyReaches,
  ...idIncome,
  ...idWork,
  ...idImport,
  ...idOwed,
  ...importSketchMomo,
  ...idSeason,
  ...idNotifications,
  ...idV2,
};

/**
 * Texts Indonesian writes exactly as English does (names, codes, a word the language borrows),
 * beyond the list every language shares.
 */
export const idSameAsEnglish: readonly string[] = [
  ...importSketchEnglish,
  'App',
  'Bank',
  'Edit',
  // The currency name is spelled the same in Indonesian.
  'Euro',
  // 'Internet' is the word Indonesian uses too.
  'Internet',
  'Log a spend in ${applicationName}',
  'Log in ${applicationName}',
  'Quick add in ${applicationName}',
  'Scan QR in ${applicationName}',
  'Scan to pay in ${applicationName}',
  'Status',
];
