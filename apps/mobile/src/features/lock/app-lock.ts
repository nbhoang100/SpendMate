import * as Crypto from 'expo-crypto';
import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useSyncExternalStore } from 'react';

import {
  hashesMatch,
  isValidPin,
  lockIsOn,
  LOCK_OFF,
  parseLockRecord,
  recordUnlocked,
  recordWrongTry,
  waitLeftMs,
  type AppLockRecord,
} from './app-lock-model';

/**
 * The app lock's device side (Stage 25): the record lives in SecureStore
 * (Keychain), the PIN only as a salted, iterated SHA-256 hash — never in the
 * database, never in a backup file. Face ID / device passcode go through
 * expo-local-authentication; the PIN is the in-app fallback.
 */

const KEY = 'spendmate.appLock.v1';
/** Hash rounds: a 4-digit PIN is small, so guessing must stay slow. */
const HASH_ROUNDS = 4096;

let record: AppLockRecord = LOCK_OFF;
let loaded = false;
let loadFailed = false;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

const OPTIONS: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

async function persist(next: AppLockRecord): Promise<void> {
  // Write first: if Keychain refuses, in-memory state must not claim success.
  await SecureStore.setItemAsync(KEY, JSON.stringify(next), OPTIONS);
  record = next;
  emit();
}

/** Read the record once; the gate covers the app until this resolves. */
export function loadAppLock(): Promise<void> {
  if (loaded && !loadFailed) return Promise.resolve();
  loading ??= SecureStore.getItemAsync(KEY, OPTIONS)
    .then((raw) => {
      record = parseLockRecord(raw);
      loadFailed = false;
    })
    .catch(() => {
      // Fail closed: a Keychain read error must never silently unlock the app.
      // The gate shows a retry instead of the content.
      loadFailed = true;
    })
    .then(() => {
      loaded = true;
      loading = null;
      emit();
    });
  return loading;
}

/** Retry after a failed Keychain read (the gate's retry button). */
export function retryLoadAppLock(): Promise<void> {
  loaded = false;
  loading = null;
  emit();
  return loadAppLock();
}

export interface AppLockState {
  readonly loaded: boolean;
  readonly loadFailed: boolean;
  readonly record: AppLockRecord;
  readonly on: boolean;
}

let snapshot: AppLockState = { loaded: false, loadFailed: false, record: LOCK_OFF, on: false };

function refreshSnapshot() {
  if (snapshot.loaded !== loaded || snapshot.loadFailed !== loadFailed || snapshot.record !== record) {
    snapshot = { loaded, loadFailed, record, on: lockIsOn(record) };
  }
  return snapshot;
}

export function useAppLock(): AppLockState {
  useEffect(() => {
    void loadAppLock();
  }, []);
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    refreshSnapshot,
    refreshSnapshot,
  );
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function hashPin(pin: string, saltHex: string): Promise<string> {
  const encoder = new TextEncoder();
  let data: Uint8Array<ArrayBuffer> = encoder.encode(`${saltHex}:${pin}`);
  for (let round = 0; round < HASH_ROUNDS; round += 1) {
    data = new Uint8Array(await Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, data));
  }
  return toHex(data);
}

export interface AuthPrompt {
  readonly prompt: string;
  readonly fallbackLabel: string;
  readonly cancelLabel: string;
}

let authInFlight = 0;

/** True while a Face ID / passcode prompt is up; the gate must not relock then. */
export function isAuthInFlight(): boolean {
  return authInFlight > 0;
}

/**
 * Face ID first, device passcode as the system fallback. Resolves false when
 * the phone has neither enrolled — the PIN pad is then the only way in.
 */
export async function authenticateDevice(prompt: AuthPrompt): Promise<boolean> {
  authInFlight += 1;
  try {
    const level = await LocalAuthentication.getEnrolledLevelAsync();
    if (level === LocalAuthentication.SecurityLevel.NONE) return false;
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: prompt.prompt,
      fallbackLabel: prompt.fallbackLabel,
      cancelLabel: prompt.cancelLabel,
      disableDeviceFallback: false,
    });
    return result.success;
  } catch {
    return false;
  } finally {
    authInFlight -= 1;
  }
}

/** Whether the phone can authenticate at all (biometrics or device passcode). */
export async function deviceAuthAvailable(): Promise<boolean> {
  try {
    return (
      (await LocalAuthentication.getEnrolledLevelAsync()) !== LocalAuthentication.SecurityLevel.NONE
    );
  } catch {
    return false;
  }
}

/** Whether Face ID (or another biometric) is enrolled, for the button label. */
export async function hasBiometrics(): Promise<boolean> {
  try {
    const [hardware, enrolled] = await Promise.all([
      LocalAuthentication.hasHardwareAsync(),
      LocalAuthentication.isEnrolledAsync(),
    ]);
    return hardware && enrolled;
  } catch {
    return false;
  }
}

export type PinResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly waitMs: number; readonly storageError?: boolean };

/** Check a PIN try against the stored hash, counting wrong tries. */
export async function tryPin(pin: string): Promise<PinResult> {
  await loadAppLock();
  const now = Date.now();
  const wait = waitLeftMs(record, now);
  if (wait > 0) return { ok: false, waitMs: wait };
  if (!lockIsOn(record) || !isValidPin(pin)) return { ok: false, waitMs: 0 };
  const hash = await hashPin(pin, record.salt);
  try {
    if (hashesMatch(hash, record.hash)) {
      await persist(recordUnlocked(record));
      return { ok: true };
    }
    const next = recordWrongTry(record, now);
    await persist(next);
    return { ok: false, waitMs: waitLeftMs(next, now) };
  } catch {
    // The try could not be recorded; say so instead of pretending it counted.
    return { ok: false, waitMs: 0, storageError: true };
  }
}

/**
 * Turn the lock on with a fresh PIN. The caller authenticates first (Face ID
 * or device passcode) and confirms the PIN twice; this only stores the hash.
 */
export async function enableAppLock(pin: string): Promise<boolean> {
  if (!isValidPin(pin)) return false;
  const salt = toHex(Crypto.getRandomBytes(16));
  const hash = await hashPin(pin, salt);
  await persist({ enabled: true, salt, hash, fails: 0, waitUntil: 0 });
  return true;
}

/** Change the PIN. The caller authenticates first. */
export async function changeAppLockPin(pin: string): Promise<boolean> {
  await loadAppLock();
  if (!lockIsOn(record)) return false;
  return enableAppLock(pin);
}

/** Turn the lock off and forget the PIN hash. The caller authenticates first. */
export async function disableAppLock(): Promise<void> {
  await persist(LOCK_OFF);
}
