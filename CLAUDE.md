# SpendMate: agent contract

Binding for every coding agent working on SpendMate (`nbhoang100/SpendMate`, branch
`spendmate`). SpendMate is a customized fork of the open-source
[6pm](https://github.com/at6pm/6pm) by Odd Eggs Studio (Apache-2.0, see `NOTICE`).
It is not an official 6pm release.

## Product rules that never bend

- **Spending only.** No income entry, no income statistics. Removed upstream
  features stay removed: work/takings, owed/split, together/shared pots,
  travel/FX, old looks/themes/fonts, Ask/Insights generators, voice input.
  The inbox screen is gone, but share/intents captures are imported into the
  ledger on app open/foreground (reconnected 2026-12-13).
- **No upstream server.** No calls to at6pm services, no upstream keys/DSNs.
  Backup/restore is local-file only (encrypted export/import).
- **Keep old data readable.** Schema, migrations and backup fields for removed
  features are never deleted; downgrading must still read existing data.
- **Max framework stays as-is** until the owner decides otherwise. All 10
  languages stay. `apps/api`, `apps/web` and Android code stay for a future APK.
- **UI syncs with Home:** warm paper `#FAF5EC`, cream cards `#FFFDF6`, amber
  `#dd8a0b`/`#f6bd60`, orange-cat mascot. Reuse existing components; never
  invent a new style. Tabs: Hôm nay / Báo cáo / Nhật ký / Cài đặt. VND only.
- **No voice recording/input anywhere.** Camera stays mic-free.

## How work is approved

- Bug-fix rounds: owner sends a bug list → list is recorded → owner approves →
  code and build right away. No sketching for bug fixes.
- New UI: sketch first, owner picks, then build exactly as chosen. Sketch
  approval is not implementation approval.
- Only change what the approved list asks. Touch nothing else
  (`karpathy-guidelines` is the default for all coding).
- One commit per approved item/stage. The branch stays green after every commit.

## Release process

- Version lives in `APP_VERSION` (`apps/mobile/app.config.ts`). The git tag must
  match it exactly: `spendmate-v${APP_VERSION}`. If a Release for that tag
  already exists, bump the version first — never republish.
- Before tagging: `git switch spendmate && git pull && git log -1 --oneline`
  and verify HEAD is the intended commit. The owner tags and pushes tags
  himself; agents never tag.
- `.github/workflows/build-ipa.yml` builds the unsigned IPA on tag push and
  publishes the Release plus `spendmate-source.json` (forced-update check reads
  it; if the JSON carries `minVersion`, enforcement has a 3-day grace — the
  workflow does not write `minVersion` yet, so every release is effectively
  mandatory after the grace). Agents cannot edit workflow files. Legacy
  workflows (`native-build*.yml`, `agent-fix.yml`, `check-types.yml`) and the
  missing CI on branch `spendmate` are owner-owned cleanups.
- `release-notes.md` holds only the latest release's notes; it becomes the
  Release notes and the source JSON description verbatim.
- File deletions that span many files are queued as one explicit `git rm` line
  for the owner to run, in stage order, after the edit commit that removed all
  references. Simulate the deletion locally before handing over the line.

## Repo conventions

- Packages are `@6pm/<dir>` (upstream names kept), ESM, export TS source.
  Versions live in the `catalog:` of `pnpm-workspace.yaml`; pnpm 12 blocks
  install scripts unless listed under `allowBuilds`.
- TypeScript strict (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`,
  `verbatimModuleSyntax`). Named exports except route files and configs.
  Files ≤ 600 lines.
- Relative imports are extensionless (Metro cannot map `.js` to `.ts`).
- Money is integer đồng. All money/time maths lives in `@6pm/domain`, never in
  a screen. Copy comes from `@6pm/i18n` (10 languages), never hard-coded.
- Native feel: UI-thread animation only (Reanimated worklets, Gesture Handler).
  No JS-thread `Animated`, no layout jumps.
- Run `pnpm exec prettier --write` on what you changed.

## Verification gate (before every push)

- Typecheck + relevant tests locally; domain tests with `TZ=Asia/Ho_Chi_Minh`.
- Gate is "no new reds" against the known baseline; never push red.
- Swift/native does not compile locally — CI build is the final gate for native
  changes. Say so when a change touches native code or config.

## Secrets

Only `.env.example` files are committed. Never print a secret value; list names
only. No upstream Sentry/RevenueCat credentials — owner's own keys only, when
the owner provides them.

## Commits

Conventional commits on branch `spendmate`; one commit per approved item; no AI
references or attribution lines. Decisions are recorded in `docs/adr/`.
