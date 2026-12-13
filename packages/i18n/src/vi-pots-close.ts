import type { Entry } from './catalogue-types';
import type { enPotsClose } from './en-pots-close';

export const viPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'Lấy từ hũ',
  'potsClose.ask.title': 'Lấy từ hũ {jar} nhé?',
  'potsClose.ask.stays': 'Hôm nay vẫn {amount}',
  'potsClose.ask.yes': 'Có, lấy từ hũ',
  'potsClose.ask.no': 'Không, tính vào hôm nay',
  'potsClose.ask.allOfJar': 'Cả hũ',
  'potsClose.ask.tomorrow': 'Ngày mai',
  'potsClose.ask.yesPart': 'Có, lấy {amount} từ hũ',
  'potsClose.ask.noAll': 'Không, tính hết',
  'potsClose.ready.full': 'Hũ {jar} đã đầy',
  'potsClose.ready.month': 'Tháng này là {jar} rồi',
  'potsClose.ready.of': '{saved} / {target}',
  'potsClose.ready.earlyWeeks': { other: 'sớm {count} tuần' },
  'potsClose.ready.earlyMonths': { other: 'sớm {count} tháng' },
  'potsClose.ready.earlyDays': { other: 'sớm {count} ngày' },
  'potsClose.ready.fromPayday': 'Từ kỳ lương tới, mỗi ngày',
  'potsClose.ready.lovely': 'Tuyệt',
  'potsClose.ready.share': 'Chia sẻ',
  'potsClose.ready.line.other.soft': 'Sẵn sàng khi bạn cần.',
  'potsClose.details.counts': 'Tính vào hôm nay',
  'potsClose.details.claimNo': 'Không',
  'potsClose.details.claimYes': 'Có',
};
