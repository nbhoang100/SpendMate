import type { Entry } from '../catalogue-types';
import type { enAsk } from '../en-ask';

// "Pregunta a 6pm" is the feature; answers speak in the first person and show the sums plainly.
export const esAsk: { readonly [Key in keyof typeof enAsk]: Entry } = {};
