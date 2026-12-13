import type { Entry } from '../catalogue-types';
import type { enTravel } from '../en-travel';

// {symbol} and {home} are currency symbols; 下方显示 is the home amount shown under the local one.
export const zhHansTravel: { readonly [Key in keyof typeof enTravel]: Entry } = {
  'travel.quick.currency': '切换币种',
};
