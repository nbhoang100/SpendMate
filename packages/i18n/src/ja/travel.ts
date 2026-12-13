import type { Entry } from '../catalogue-types';
import type { enTravel } from '../en-travel';

// The Live Activity lines sit after a large amount, so they read as its tail (残り, オーバー).
export const jaTravel: { readonly [Key in keyof typeof enTravel]: Entry } = {
  'travel.quick.currency': '通貨を切り替え',
  // A đồng home: Vietnamese banks pay the region's QRs. Any other home pays the local way.
};
