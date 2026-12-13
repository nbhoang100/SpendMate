import type { Entry } from '../catalogue-types';
import type { enWidgetsGuide } from '../en-widgets-guide';

// Steps name iOS controls as the Indonesian iPhone shows them (Tambah Widget, Sesuaikan, Tambah
// Kontrol, Tombol Tindakan). Siri has no Indonesian, so the spoken phrase stays English.
export const idWidgetsGuide: { readonly [Key in keyof typeof enWidgetsGuide]: Entry } = {};
