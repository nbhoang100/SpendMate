import { describe, expect, it } from '@jest/globals';

import {
  hashesMatch,
  isValidPin,
  lockIsOn,
  LOCK_OFF,
  mustShowLock,
  parseLockRecord,
  recordUnlocked,
  recordWrongTry,
  waitAfterFails,
  waitLeftMs,
  type AppLockRecord,
} from './app-lock-model';

const ON: AppLockRecord = { enabled: true, salt: 'aa', hash: 'bb', fails: 0, waitUntil: 0 };

describe('app lock model', () => {
  it('accepts only 4-digit PINs', () => {
    expect(isValidPin('1234')).toBe(true);
    expect(isValidPin('0000')).toBe(true);
    expect(isValidPin('123')).toBe(false);
    expect(isValidPin('12345')).toBe(false);
    expect(isValidPin('12a4')).toBe(false);
    expect(isValidPin('')).toBe(false);
  });

  it('is off by default and needs a PIN hash to count as on', () => {
    expect(lockIsOn(LOCK_OFF)).toBe(false);
    expect(lockIsOn(ON)).toBe(true);
    expect(lockIsOn({ ...ON, hash: '' })).toBe(false);
    expect(lockIsOn({ ...ON, enabled: false })).toBe(false);
  });

  it('parses a stored record and rejects anything unexpected', () => {
    expect(parseLockRecord(JSON.stringify(ON))).toEqual(ON);
    expect(parseLockRecord(null)).toEqual(LOCK_OFF);
    expect(parseLockRecord('not json')).toEqual(LOCK_OFF);
    expect(parseLockRecord('{"enabled":true}')).toEqual(LOCK_OFF);
    expect(parseLockRecord('42')).toEqual(LOCK_OFF);
  });

  it('waits only after the free tries, doubling to a cap', () => {
    expect(waitAfterFails(4)).toBe(0);
    expect(waitAfterFails(5)).toBe(30_000);
    expect(waitAfterFails(6)).toBe(60_000);
    expect(waitAfterFails(7)).toBe(120_000);
    expect(waitAfterFails(20)).toBe(300_000);
  });

  it('counts wrong tries and clears them on unlock', () => {
    let record = ON;
    for (let i = 0; i < 5; i += 1) record = recordWrongTry(record, 1_000);
    expect(record.fails).toBe(5);
    expect(waitLeftMs(record, 1_000)).toBe(30_000);
    expect(waitLeftMs(record, 31_000)).toBe(0);
    const cleared = recordUnlocked(record);
    expect(cleared.fails).toBe(0);
    expect(cleared.waitUntil).toBe(0);
    expect(recordUnlocked(cleared)).toBe(cleared);
  });

  it('shows the lock only when on and not yet unlocked this session', () => {
    expect(mustShowLock(ON, false)).toBe(true);
    expect(mustShowLock(ON, true)).toBe(false);
    expect(mustShowLock(LOCK_OFF, false)).toBe(false);
  });

  it('compares hashes exactly', () => {
    expect(hashesMatch('abcd', 'abcd')).toBe(true);
    expect(hashesMatch('abcd', 'abce')).toBe(false);
    expect(hashesMatch('abcd', 'abc')).toBe(false);
    expect(hashesMatch('', '')).toBe(false);
  });
});
