import type { Entry } from './catalogue-types';
import type { enWork } from './en-work';

export const viWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.stamp': 'VIỆC',
  'work.stampOffered': 'VIỆC?',
  'work.perDay': '+{amount} MỖI NGÀY',
  'work.landing': 'Từ việc',

  'work.close.yoursSpend': 'CỦA BẠN · TÍNH HÔM NAY',
  'work.close.workSpend': 'CỦA VIỆC · NGÀY VẪN GIỮ',
  'work.close.yoursIn': 'CỦA BẠN · VÀO CÁC NGÀY',
  'work.close.workIn': 'CỦA VIỆC · DOANH THU HÔM NAY',
  'work.close.rememberedIn': 'Đã đóng dấu. Từ giờ tiền của {name} là tiền việc.',
  'work.close.rememberedShop': 'Đã đóng dấu. Từ giờ {name} là chi cho việc.',

  'work.card.title': 'Việc',
};
