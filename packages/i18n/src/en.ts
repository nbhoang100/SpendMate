import { enCaptureAlerts } from './en-capture-alerts';
import { enCaptureWalk } from './en-capture-walk';
import { enNative } from './en-native';
import { enSharing } from './en-sharing';
import { enShareCards } from './en-share-cards';
import { enShareCardsIncome } from './en-share-cards-income';
import { enShareExt } from './en-share-ext';
import { enIntents } from './en-intents';
import { enSurfaces } from './en-surfaces';
import { enWidgets } from './en-widgets';
import { enReceiptEmail } from './en-receipt-email';
import { enBackup } from './en-backup';
import { enLock } from './en-lock';
import { enExport } from './en-export';
import { enMaxCodes } from './en-max-codes';
import { enPrivacyAi } from './en-privacy-ai';
import { enScan } from './en-scan';
import { enBanks } from './en-banks';
import { enLooks } from './en-looks';
import { enOnboarding } from './en-onboarding';
import { enDiary } from './en-diary';
import { enPlan } from './en-plan';
import { enClose } from './en-close';
import { enCompanion } from './en-companion';
import { enToday } from './en-today';
import { enCategories } from './en-categories';
import { enTravel } from './en-travel';
import { enCompanions } from './en-companions';
import { enWidgetsGuide } from './en-widgets-guide';
import { enDuo } from './en-duo';
import { enMoneyIn } from './en-money-in';
import { enPotsClose } from './en-pots-close';
import { enPotsPlan } from './en-pots-plan';
import { enPots } from './en-pots';
import { enFirstCatch } from './en-first-catch';
import { enCaptureLog } from './en-capture-log';
import { enSettingsPages } from './en-settings-pages';
import { enPhoto } from './en-photo';
import { enMoneyReaches } from './en-money-reaches';
import { enIncome } from './en-income';
import { enWork } from './en-work';
import { enImport, importSketchMomo } from './en-import';
import { enOwed } from './en-owed';
import { enNotifications } from './en-notifications';
import { enSeason } from './en-season';
import { enV2 } from './en-v2';

/** The source catalogue: every key the app uses, in English. */
export const en = {
  ...enOnboarding,
  ...enDiary,
  ...enPlan,
  ...enClose,
  ...enToday,
  ...enCategories,
  ...enScan,
  ...enBanks,
  ...enLooks,
  ...enCompanion,
  ...enBackup,
  ...enLock,
  ...enExport,
  ...enMaxCodes,
  ...enPrivacyAi,
  ...enNative,
  ...enSharing,
  ...enShareCards,
  ...enShareCardsIncome,
  ...enShareExt,
  ...enIntents,
  ...enCaptureWalk,
  ...enCaptureAlerts,
  ...enSurfaces,
  ...enWidgets,
  ...enReceiptEmail,
  ...enTravel,
  ...enCompanions,
  ...enWidgetsGuide,
  ...enDuo,
  ...enMoneyIn,
  ...enPotsClose,
  ...enPotsPlan,
  ...enPots,
  ...enFirstCatch,
  ...enCaptureLog,
  ...enSettingsPages,
  ...enPhoto,
  ...enMoneyReaches,
  ...enIncome,
  ...enWork,
  ...enImport,
  ...enOwed,
  ...importSketchMomo,
  ...enSeason,
  ...enNotifications,
  ...enV2,
} as const;
