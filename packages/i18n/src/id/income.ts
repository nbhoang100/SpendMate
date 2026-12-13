import type { Entry } from '../catalogue-types';
import type { enIncome } from '../en-income';

export const idIncome: { readonly [Key in keyof typeof enIncome]: Entry } = {
  'income.nth1': 'pertama',
  'income.nth2': 'kedua',
  'income.nth3': 'ketiga',
  'income.nth4': 'keempat',
  'income.nth5': 'kelima',
  'income.landed.label': 'Sudah masuk',
  'companion.income.quiet':
    'Masih sepi. Begitu uang masuk, aku sisihkan untuk tagihan dulu, lalu hitung hari-harimu.',
  'companion.income.in': {
    other:
      '{amount} dari {name} sudah masuk. {setAside}; harimu {line}, dan ada {count} hari cadangan lagi.',
  },
  'companion.income.someone': 'Seseorang',
  'companion.income.low': { other: 'Masih cukup {count} hari lagi, sampai {date}.' },
  'companion.income.quietDays': {
    other: '{count} hari tak ada yang masuk, tapi kamu masih cukup sampai {date}.',
  },
  'companion.income.owes': '{name} masih berutang {amount}.',
  'companion.income.askReach':
    'Gajimu naik turun, jadi aku belajar trik baru. Satu pertanyaan saja, dan angkamu mengikuti uang yang benar-benar masuk.',
  'companion.income.inNoHand': '{amount} dari {name} sudah masuk. {setAside}; harimu {line}.',
  'companion.income.inPlain': {
    other: '{amount} dari {name} sudah masuk. Harimu {line}, dan ada {count} hari cadangan lagi.',
  },
  'companion.income.inPlainNoHand': '{amount} dari {name} sudah masuk. Harimu {line}.',
  'companion.income.setAside.both': 'Tagihan dan Masa depanmu sudah disisihkan',
  'companion.income.setAside.bills': 'Tagihan sudah disisihkan',
  'companion.income.setAside.futureYou': 'Masa depanmu sudah disisihkan',
};
