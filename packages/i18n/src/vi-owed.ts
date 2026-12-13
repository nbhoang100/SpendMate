import type { Entry } from './catalogue-types';
import type { enOwed } from './en-owed';

// "Đòi" for Ask and "Bao luôn" for Cover it, as the design writes them.
export const viOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

  'owed.account.title': 'Tài khoản nhận tiền',
  'owed.account.bank': 'Ngân hàng',
  'owed.account.number': 'Số tài khoản',
  'owed.account.name': 'Tên',
  'owed.account.every': 'MỖI PHẦN SẼ GHI',
  'owed.account.pickBank': 'Chọn',
  'owed.account.numberPlaceholder': 'Số tài khoản',
  'owed.account.namePlaceholder': 'Như ngân hàng ghi',
  'owed.account.kept': 'Lưu tại đây',
  'owed.account.neverSent': 'Không gửi đi',
  'owed.account.movesNothing': 'Không chuyển tiền',
  'owed.account.notSet': 'Chưa có',
};
