/**
 * The app lock's pure rules (Stage 25): a 4-digit PIN, stored only as a salted
 * hash record, and a growing wait after repeated wrong tries. No storage, no
 * native calls here — `app-lock.ts` owns those, so every rule is testable.
 */

export const PIN_LENGTH = 4;

/** Wrong tries allowed before the wait starts. */
export const PIN_FREE_TRIES = 5;
/** First wait, doubling per further wrong try, capped. */
export const PIN_WAIT_BASE_MS = 30_000;
export const PIN_WAIT_MAX_MS = 5 * 60_000;

/** What SecureStore keeps. The PIN itself is never in here, only its hash. */
export interface AppLockRecord {
  readonly enabled: boolean;
  /** Random hex salt, unique per PIN. */
  readonly salt: string;
  /** Hex hash of salt + PIN, iterated (see app-lock.ts). */
  readonly hash: string;
  /** Consecutive wrong PIN tries. */
  readonly fails: number;
  /** Epoch ms before which PIN tries are refused; 0 when not waiting. */
  readonly waitUntil: number;
}

export const LOCK_OFF: AppLockRecord = {
  enabled: false,
  salt: '',
  hash: '',
  fails: 0,
  waitUntil: 0,
};

export function isValidPin(pin: string): boolean {
  return pin.length === PIN_LENGTH && /^[0-9]+$/.test(pin);
}

/** A record only counts as a lock when it is on and actually holds a PIN hash. */
export function lockIsOn(record: AppLockRecord): boolean {
  return record.enabled && record.salt.length > 0 && record.hash.length > 0;
}

/** Parse what SecureStore held; anything unexpected reads as lock off. */
export function parseLockRecord(raw: string | null): AppLockRecord {
  if (!raw) return LOCK_OFF;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== 'object' || value === null) return LOCK_OFF;
    const record = value as Partial<AppLockRecord>;
    if (
      typeof record.enabled !== 'boolean' ||
      typeof record.salt !== 'string' ||
      typeof record.hash !== 'string' ||
      typeof record.fails !== 'number' ||
      typeof record.waitUntil !== 'number'
    ) {
      return LOCK_OFF;
    }
    return {
      enabled: record.enabled,
      salt: record.salt,
      hash: record.hash,
      fails: Math.max(0, Math.floor(record.fails)),
      waitUntil: Math.max(0, record.waitUntil),
    };
  } catch {
    return LOCK_OFF;
  }
}

/** The wait a wrong try earns: none for the first few, then doubling. */
export function waitAfterFails(fails: number): number {
  if (fails < PIN_FREE_TRIES) return 0;
  const doublings = fails - PIN_FREE_TRIES;
  return Math.min(PIN_WAIT_BASE_MS * 2 ** doublings, PIN_WAIT_MAX_MS);
}

/** Milliseconds of wait left at `now`; 0 when a PIN try is allowed. */
export function waitLeftMs(record: AppLockRecord, now: number): number {
  return Math.max(0, record.waitUntil - now);
}

/** The record after a wrong PIN try at `now`. */
export function recordWrongTry(record: AppLockRecord, now: number): AppLockRecord {
  const fails = record.fails + 1;
  const wait = waitAfterFails(fails);
  return { ...record, fails, waitUntil: wait > 0 ? now + wait : 0 };
}

/** The record after a correct unlock: the wrong-try count starts over. */
export function recordUnlocked(record: AppLockRecord): AppLockRecord {
  return record.fails === 0 && record.waitUntil === 0
    ? record
    : { ...record, fails: 0, waitUntil: 0 };
}

/**
 * Whether the lock screen must show: the lock is on and this foreground
 * session has not unlocked yet. Locking is immediate on backgrounding, so a
 * fresh session (cold open or return from background) always starts locked.
 */
export function mustShowLock(record: AppLockRecord, unlockedThisSession: boolean): boolean {
  return lockIsOn(record) && !unlockedThisSession;
}

/** Compare two hex hashes without leaking where they first differ. */
export function hashesMatch(a: string, b: string): boolean {
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}
