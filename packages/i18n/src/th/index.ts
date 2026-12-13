import type { Catalogue } from '../catalogue-types';
import { thMaxCodes } from './max-codes';
import { thBackup } from './backup';
import { thLock } from './lock';
import { thBanks } from './banks';
import { thCaptureAlerts } from './capture-alerts';
import { thCaptureWalk } from './capture-walk';
import { thCategories } from './categories';
import { thClose } from './close';
import { thCompanion } from './companion';
import { thCompanions } from './companions';
import { thDiary } from './diary';
import { thDuo } from './duo';
import { thExport } from './export';
import { thIntents } from './intents';
import { thLooks } from './looks';
import { thMoneyIn } from './money-in';
import { thPotsClose } from './pots-close';
import { thPotsPlan } from './pots-plan';
import { thPots } from './pots';
import { thNative } from './native';
import { thOnboarding } from './onboarding';
import { thPlan } from './plan';
import { thPrivacyAi } from './privacy-ai';
import { thReceiptEmail } from './receipt-email';
import { thScan } from './scan';
import { thShareExt } from './share-ext';
import { thSharing } from './sharing';
import { thShareCards } from './share-cards';
import { thShareCardsIncome } from './share-cards-income';
import { thSurfaces } from './surfaces';
import { thWidgets } from './widgets';
import { thToday } from './today';
import { thTravel } from './travel';
import { thWidgetsGuide } from './widgets-guide';
import { thFirstCatch } from './first-catch';
import { thCaptureLog } from './capture-log';
import { thSettingsPages } from './settings-pages';
import { thPhoto } from './photo';
import { thMoneyReaches } from './money-reaches';
import { thIncome } from './income';
import { thWork } from './work';
import { thImport } from './import';
import { thOwed } from './owed';
import { thNotifications } from './notifications';
import { thSeason } from './season';
import { importSketchEnglish, importSketchMomo } from '../en-import';

export { thAndroid } from './android';

/** Thai: every key of the English catalogue. */
import { thV2 } from './v2';

export const th: Catalogue = {
  ...thMaxCodes,
  ...thOnboarding,
  ...thDiary,
  ...thPlan,
  ...thClose,
  ...thToday,
  ...thCategories,
  ...thScan,
  ...thBanks,
  ...thLooks,
  ...thCompanion,
  ...thBackup,
  ...thLock,
  ...thExport,
  ...thPrivacyAi,
  ...thNative,
  ...thSharing,
  ...thShareCards,
  ...thShareCardsIncome,
  ...thShareExt,
  ...thIntents,
  ...thCaptureWalk,
  ...thCaptureAlerts,
  ...thSurfaces,
  ...thWidgets,
  ...thReceiptEmail,
  ...thTravel,
  ...thCompanions,
  ...thWidgetsGuide,
  ...thDuo,
  ...thMoneyIn,
  ...thPotsClose,
  ...thPotsPlan,
  ...thPots,
  ...thFirstCatch,
  ...thCaptureLog,
  ...thSettingsPages,
  ...thPhoto,
  ...thMoneyReaches,
  ...thIncome,
  ...thWork,
  ...thImport,
  ...thOwed,
  ...importSketchMomo,
  ...thSeason,
  ...thNotifications,
  ...thV2,
};

/**
 * Texts Thai writes exactly as English does (names, codes, a word the language borrows),
 * beyond the list every language shares.
 */
export const thSameAsEnglish: readonly string[] = [...importSketchEnglish];
