# ADR-0002 — Seasonal themes pattern

Status: accepted · 2026-12-14

Every seasonal theme (Noel first) follows the same pattern:

1. Two equal square tiles in Tuỳ chọn theme: Mặc định first, seasonal theme second;
   one line below ("Theme theo mùa sắp có"). No placeholder themes.
2. Selecting applies to the whole app in place (no jump to Home): V2 palette
   (`V2_<SEASON>_LIGHT/DARK` in spendmate-v2-ui) + legacy tokens
   (`packages/theme`) change together; Sáng/Tối keeps working inside the theme.
3. Home cat card takes the season's hero gradient; text/slogan colours are
   re-harmonised for contrast on it.
4. The orange cat wears the season accessory everywhere it appears
   (V2Cat + opening-flow cat; accessory replaces the Pro crown while active).
5. Ambient effect (Noel: falling snow) overlays every tab from the home shell,
   pointer-transparent and reduce-motion safe.
6. Palette pairs a dominant hue with a supporting hue (Noel: green + blue),
   accent for actions, one warm highlight (Noel: red hat, gold).
