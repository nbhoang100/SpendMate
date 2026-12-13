import type { Entry } from '../catalogue-types';
import type { enInsights } from '../en-insights';

// The companion talks casually (だね、よ) and rarely names the user; plain lines are です・ます.
// The day's limit is the “ライン”, a jar is a 瓶, a pay cycle is a サイクル.
export const jaInsights: { readonly [Key in keyof typeof enInsights]: Entry } = {};
