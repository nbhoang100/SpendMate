import { describe, expect, it } from '@jest/globals';

import { translatorFor, type Platform } from '@6pm/i18n';

import { firstCatchWords, type WordsContext } from './notification-words';

const on = (platform: Platform, amounts = true) => {
  const translate = translatorFor(platform);
  return {
    t: (key: Parameters<typeof translate>[1], params?: Record<string, string | number>) =>
      (translate as (l: string, k: string, p?: object) => string)('en', key, params),
    tone: 'soft',
    amounts,
  } as unknown as Pick<WordsContext, 't' | 'tone' | 'amounts'>;
};

describe('the first catch, said once', () => {
  it('keeps {amount} and {name} for the phone to fill in', () => {
    expect(firstCatchWords(on('ios'))).toEqual({
      named: 'Caught your first one: {amount} · {name}. That’s all it takes.',
      noName: 'Caught your first one. That’s all it takes.',
    });
  });

  it('leaves amounts off the lock screen when they are not allowed there', () => {
    expect(firstCatchWords(on('ios', false)).named).toBe(
      'Caught your first one from {name}. That’s all it takes.',
    );
  });
});
