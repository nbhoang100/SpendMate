import { describe, expect, it } from '@jest/globals';

import { importInbox, type InboxImportDeps } from './inbox-import';

const AT = '2026-12-13T03:00:00.000Z';
const UUID = '123e4567-e89b-42d3-a456-426614174000';

function deps(files: { id: string; json: string; photo?: string }[]) {
  const removed: string[] = [];
  const heard: unknown[] = [];
  const testArrived: unknown[] = [];
  const reports: string[] = [];
  const store = {
    getSnapshot: () => ({
      today: '2026-12-13',
      categories: [{ id: 'food' }],
      cycle: { start: '2026-12-01' },
      cycleSpends: [],
      bills: [],
    }),
    tables: { spends: { get: async () => null } },
    db: { getAllAsync: async () => [] },
    exclusive: async <T,>(task: () => Promise<T>) => task(),
    loadInTurn: async () => undefined,
  };
  const actions = {
    // A duplicate: ingest finds the sighting already there and saves nothing new.
    ingest: async () => ({ step: 'duplicate', capture: null }),
    hear: (item: unknown) => heard.push(item),
    update: async () => undefined,
    attachPhoto: async () => undefined,
    ruleCategory: async () => null,
  };
  const value = {
    store,
    actions,
    enrich: async (item: unknown) => item,
    inbox: {
      readInbox: async () => files,
      removeInbox: async (ids: readonly string[]) => {
        removed.push(...ids);
      },
    },
    testArrived: (item: unknown) => testArrived.push(item),
    report: (message: string) => reports.push(message),
  } as unknown as InboxImportDeps;
  return { value, removed, heard, testArrived, reports };
}

describe('importInbox', () => {
  it('drops invalid and unknown-app files, tells test arrivals, removes every handled file', async () => {
    const spend = {
      v: 1,
      id: UUID,
      kind: 'spend',
      source: 'alert',
      status: 'caught',
      at: AT,
      amount: 85000,
      merchant: 'Shop',
      categoryId: 'food',
      alertWords: { app: 'Some Chat App', title: '', body: 'hi' },
    };
    const test = { v: 1, id: UUID, kind: 'test', token: 'abc', at: AT };
    const d = deps([
      { id: 'bad', json: 'not json' },
      { id: 'unknown', json: JSON.stringify(spend) },
      { id: 'test', json: JSON.stringify(test) },
    ]);
    const result = await importInbox(d.value);
    expect(result).toEqual({ saved: 0, removed: 3 });
    expect(d.removed).toEqual(['bad', 'unknown', 'test']);
    expect(d.testArrived).toHaveLength(1);
    expect(d.reports).toHaveLength(2);
  });

  it('a duplicate spend saves nothing new and its file is still removed once', async () => {
    const spend = {
      v: 1,
      id: UUID,
      kind: 'spend',
      source: 'shared',
      status: 'kept',
      at: AT,
      amount: 85000,
      merchant: 'The Coffee House',
      categoryId: 'food',
    };
    const d = deps([{ id: UUID, json: JSON.stringify(spend) }]);
    const result = await importInbox(d.value);
    expect(result).toEqual({ saved: 0, removed: 1 });
    expect(d.removed).toEqual([UUID]);
  });

  it('no inbox source is a no-op', async () => {
    const d = deps([]);
    const { inbox: _inbox, ...rest } = d.value;
    await expect(importInbox(rest as InboxImportDeps)).resolves.toEqual({
      saved: 0,
      removed: 0,
    });
  });
});
