# Log

Append-only record of what happened in this brain and when. Newest at the
bottom. Entry kinds: `ingest`, `query`, `lint`, `refactor`.

`grep "^## \[" log.md | tail -5` gives the last five entries.

## [2026-10-23] refactor | Brain initialised
Pages touched: CLAUDE.md, index.md, log.md, raw/README.md, [[overview]]
Created the brain at `brain/` on the model of the `pg-corporate` brain at Yustin's request: schema in `CLAUDE.md`, `raw/` for new immutable sources, `wiki/` with sources, decisions, entities, topics and notes. Adapted to a solo product project: `docs/plans/` stays where the `brainstorming` and `writing-plans` skills write it and counts as a second immutable source location; a `## What was built` section on every source page records the gap between plan and code; no personal data of players, parents or coaches.

## [2026-10-23] ingest | Initial ingest of all existing sources
Pages touched: 12 source pages, 14 decision pages, 9 entity pages, 12 topic pages, [[overview]], `index.md`
Batch ingest, done in one session without the per-source check-in the schema prescribes, because the brain was being seeded from the project's own documents. Sources: the February 2026 project document (`docs/teamplanner-project-documentatie.docx`) and the eleven design documents in `docs/plans/`; implementation plans are covered on their design's source page. Each source was checked against the repository on 2026-10-23. The picture that emerged: the MVP and growth features were built as planned; push notifications (an MVP must-have) and the native app were never built; the February Stripe tiers were superseded by growth-first; the active-team count that drives the growth plan is measured nowhere. Twelve unsourced claims (reasons visible only in git history) are listed in [[open-questions]] for Yustin to confirm. Review requested before the pages are treated as agreed.

## [2026-10-23] ingest | Android app and the parity ledger
Pages touched: [[teamplanner-android]] (new), [[web-android-parity]] (new), [[2026-03-13-android-app-in-kotlin-as-one-to-one-port]] (new), [[2026-10-23-web-is-the-source-of-truth-for-both-clients]] (new), [[2026-03-13-android-phase2-core-screens-design]], [[2026-03-13-android-phase3-interaction-design]], [[2026-03-13-android-phase4-complex-features-design]] (new), [[2026-03-13-native-app-as-separate-expo-repo]] (superseded), [[native-app]] (rewritten), [[notifications]], [[overview]], [[open-questions]], [[product-vision-and-roadmap]], [[growth-and-seo]], [[data-model-and-permissions]], [[statistics-and-fair-playing-time]], [[2026-02-26-skills-as-jsonb-without-history]], [[2026-02-19-pwa-over-native-app]], [[2026-03-02-share-images-from-hidden-components]], [[2026-03-13-seo-blog-native-app-design]], [[be-fair]], [[g-voetbal]], CLAUDE.md, `index.md`
Yustin reported that an Android app exists at `../teamplanner-android` (GitHub `yustinTR/teamplanner-android`), Kotlin + Jetpack Compose, meant to be identical to the web app, still in development, and asked for one brain that keeps both clients from drifting. Ingested its three design documents and its git history: scaffolded 2026-03-13 in Kotlin instead of the Expo plan approved that day; phases 1–4 built by 2026-03-15; phase 5 (push, Play Store) open; no commits since until the 2026-10-23 rename. The brain's earlier claim that the native app was never started was wrong and is corrected everywhere. New standing rule: the web app is the source of truth, Android follows, allowed differences are written down; `web-android-parity` is the ledger, with the gaps found by grepping both codebases (3-4-3, season dashboard, sync settings, voetbal.nl import, match-report sharing, onboarding, multi-team unverified) and one case where Android led (coach-set availability, 2026-03-13 vs web 2026-04-10). Side finding while checking the code: the web replaced the ten 1–10 skills with six EA FC categories 1–99 on 2026-03-02, which is what `skills_version` in `PROJECT_CONTEXT.md` refers to; the skills decision page is amended, and `PROJECT_CONTEXT.md` is flagged stale on skills and team types. Schema now lists `../teamplanner-android/docs/plans/` as a third immutable source location.

## [2026-10-23] ingest | Yustin answers the open questions
Pages touched: [[2026-10-23-open-questions-answered]] (new), [[2026-10-23-android-share-image-matches-the-web-card]], [[2026-10-23-push-per-client-web-first]], [[2026-10-23-statistics-per-season-august-to-july]], [[2026-10-23-storybook-is-the-design-system-figma-dropped]] (new), [[open-questions]], [[web-android-parity]], [[overview]], [[native-app]], [[notifications]], [[monetisation]], [[growth-and-seo]], [[product-vision-and-roadmap]], [[statistics-and-fair-playing-time]], [[data-model-and-permissions]], [[design-and-motion]], [[voetbal-nl-integration]], [[voetbal-nl]], [[be-fair]], [[myteamplanner-nl]], and the decision pages for the domain, share images, landing page, Kotlin app, skills, admin role and PWA; `index.md`
Yustin answered 21 of the 23 questions in one chat message, quoted verbatim on the source page. All seven git-history-only reasons are now sourced. Four decisions recorded: Android share image at the web's size (delegated to the assistant), push per client with web first, statistics per season August–July, Storybook as the design system with Figma dropped. Facts: 25 active teams on 2026-10-23; parent view, carpool and PDF export deferred not dropped; onboarding and match-report sharing to be ported to Android; ads only when "100% up and running"; VoetbalAssist probably unlicensed; player-data deletion must be possible; iOS deferred on licence cost. Still open: voetbal.nl import on Android (11), review and provenance of seeded exercises (20), sync-failure alerting, ads and children, the definition of "active team".

## [2026-10-23] ingest | Second batch of answers
Pages touched: [[2026-10-23-open-questions-answered]], [[web-android-parity]], [[training-content]], [[knvb-rinus]], [[voetbal-nl-integration]], [[growth-and-seo]], [[overview]], [[open-questions]], `index.md`
Yustin answered the remaining questions: the voetbal.nl import belongs on Android as well as the web (last undecided ledger row closed — every feature gap is now a port); the seeded exercises were reviewed and contain KNVB material (licence unchecked); a sync-failure alert is wanted; and the "25 active teams" are 25 rows in `teams`, not an activity measure — the overview and growth pages are corrected and a definition of "active" is proposed. Open: ads and children, the KNVB licence, the active-team definition.

## [2026-10-23] ingest | Third batch of answers
Pages touched: [[2026-10-23-active-team-definition]] (new), [[2026-10-23-open-questions-answered]], [[training-content]], [[knvb-rinus]], [[growth-and-seo]], [[monetisation]], [[overview]], [[open-questions]], `index.md`
Closed the last items: the exercises are inspired by KNVB material, not copied, so the licence question is gone; the ads-and-children question is dropped at Yustin's request; and the proposed definition of an active team is accepted as a decision. The brain has no unanswered question from the initial ingest left; what remains open is work (ports, push, season filter, sync alert, first active-team reading).

## [2026-10-23] refactor | Web Push, seasons and sync alert built; first active-team count
Pages touched: [[2026-10-23-active-team-count]] (new note), [[2026-08-24-web-push-via-service-worker]] (accepted), [[2026-10-23-statistics-per-season-august-to-july]], [[notifications]], [[statistics-and-fair-playing-time]], [[voetbal-nl-integration]], [[growth-and-seo]], [[onboarding-and-conversion]], [[web-android-parity]], [[overview]], [[open-questions]], `index.md`
Three web commits the same day (`0c3e1a3` push, `2931452` seasons, `c6f2e25` sync alert) close the first three steps of the plan agreed with Yustin. The first active-team reading, taken with the agreed definition, is 2 of 22 teams, with 20 teams that never got a second member — the overview's first risk is now adoption rather than silence. Ledger rows added for push, the season filter and the sync alert as Android gaps.

## [2026-10-23] refactor | Android brought to parity; phase 5 designed
Pages touched: [[web-android-parity]], [[teamplanner-android]], [[native-app]], [[2026-10-23-android-share-image-matches-the-web-card]], [[overview]], [[open-questions]]
One Android commit ports every open ledger row except push: 3-4-3, season statistics with a dashboard, sync settings with refresh, onboarding checklist and hints, match report sharing, voetbal.nl import through the web API (which now accepts a Bearer token, web commit `fea0478`), share image at the web's scale. Found and fixed a model bug (two non-existent match columns). The share-image decision is corrected: the web card is 540 px at scale 2, not 1080×1350. The build toolchain was set up outside the repository (OpenJDK 21, SDK 35, Gradle 8.11.1) and `assembleDebug` passes; no device run yet. Phase 5 is designed in the Android repository and blocked on Firebase and Play Console accounts.

## [2026-10-23] refactor | Android push built, emulator run, schema drift fixed
Pages touched: [[2026-10-23-android-emulator-test-setup]] (new note), [[web-android-parity]], [[teamplanner-android]], [[notifications]], [[voetbal-nl-integration]], [[open-questions]], `index.md`
With the Firebase MCP installed but its login still pending, the Android push client and the server's FCM path were built so only configuration remains. A headless emulator run with a dedicated test account and test team found column drift in five models and a camelCase/snake_case mismatch in the substitution plan — Android could not decode any plan saved on the web — all fixed (Android commits `fe6b4ed`, and the lineup-key fix). `SYNC_ALERT_USER_IDS` now points at Yustin. Web commit `0a5de23` adds FCM sending.

## [2026-10-23] refactor | Android push verified end to end
Pages touched: [[web-android-parity]], [[notifications]], [[native-app]], [[teamplanner-android]], [[open-questions]], [[2026-10-23-android-emulator-test-setup]]
Yustin logged the Firebase MCP in; the project `myteamplanner` and its Android app were created, the app configured from `local.properties`, the token registered (after fixing an unserialised default `platform`), the service-account key stored in Vercel, and a message sent from this machine through FCM arrived on the emulator; the tap deep link is unverified. Phase 5 is now only the Play Store. Everything from today waits for a production deploy of `develop`.

## [2026-10-23] refactor | Release to production; service worker was missing
Pages touched: [[notifications]], [[2026-02-19-pwa-over-native-app]], [[overview]], [[open-questions]]
`develop` merged to `main` (`89cd49d`). Two production-only bugs found while verifying: `/sw.js` redirected to `/login` without a session (middleware matcher, fixed `9f626c5`), and no `sw.js` existed at all because the Turbopack build skips the Serwist webpack plugin — the PWA had shipped without a service worker since Next 16; fixed by building with webpack (`47ee95f`). Android push verified earlier the same day.

## [2026-10-23] refactor | Play Store release prepared
Pages touched: [[native-app]], [[teamplanner-android]], [[open-questions]]
Yustin has a Play Console account. Upload keystore generated outside the repository, release signing and R8 rules added, the signed minified build smoke-tested on the emulator (login, dashboard, statistics, match detail), listing copy, feature graphic and six screenshots written to `docs/play-store/`. Production web: the webpack build restored the service worker (`sw.js` 200 with push handlers).

## [2026-10-23] refactor | Play Console filled in through the browser
Pages touched: [[native-app]], [[open-questions]], [[teamplanner-android]]
Driven through Yustin's logged-in Play Console session: Play refused targetSdk 35, so the Android app now targets 36 (versionCode 3) and release 3 (1.1.0) is live on the internal test track with Yustin as tester. Privacy policy, ads, advertising ID, government, finance, health, IARC (PEGI 3), category Sport, contact details and the complete store listing are saved. Data safety demanded an account-deletion URL, which did not exist: the web app gained `/account-verwijderen` (e-mail request, what is deleted, 30 days), deployed to production. Learned: a personal developer account cannot publish to production until a closed test has run with 12 testers for 14 days. Blocked on a reviewer account password (sign-in details), which gates target audience and data safety.

## [2026-10-23] refactor | Play Console submission complete
Pages touched: [[native-app]], [[open-questions]]
Yustin set the reviewer account's password and filled in sign-in details himself (the permission filter refused both the SQL reset and the credentials form). After that: target audience 18+, data safety saved, store contact details re-saved (a missed confirmation dialog had dropped them the first time), closed-test track configured (Netherlands, tester list), and a closed-test release created. Play's pre-submission check flagged Kotlin `removeFirst()` on a `MutableList` in `LineupGenerator` (NoSuchMethodError on Android ≤14 with compileSdk 35+); fixed as `removeAt(0)`, rebuilt as versionCode 4, re-uploaded. Fourteen changes submitted for review; the Console shows "Wijzigingen worden beoordeeld".

## [2026-10-25] query | Play review approved; closed test is the channel
Pages touched: [[open-questions]]
Checked the Console: Google approved the 2026-10-23 submission within the hour (notification "App-update gepubliceerd", 18:05); closed-test Alpha release 4 is available to listed testers, the "(unreviewed)" temporary name is gone, 0 testers opted in. Yustin will not find 12 testers and has no KvK, so the agreed route is: keep the closed test running indefinitely as the Android distribution channel (self-join Google Group + link on myteamplanner.nl), apply for production only when twelve real users have accumulated; the PWA stays the primary path.

## [2026-10-25] refactor | Closed test wired as the Android install channel
Pages touched: [[native-app]], [[open-questions]]
Google Group "MyTeamPlanner Android testers" created (Yustin solved the captcha), set as the Alpha track's tester source next to the mailing list. Web: `/android` page (two steps, Google-account caveat, why-a-test-version explanation), landing-page block, footer link, profile card; public route; merged to `main` and live. Rejected on the way: automating fake testers with Playwright — it would be fabricating the test Google asks about in the production application.

## [2026-10-25] query | SEO reality check and first fixes
Pages touched: [[growth-and-seo]]
Search Console (via Yustin's browser): 3 indexed pages, 20 discovered-not-indexed (all blog), 33 clicks / 528 impressions in 3 months. Vercel Analytics 28 days: mostly direct traffic; search engines and ChatGPT a handful each. Fixes shipped to production: feature pages now link to their blog articles (RelatedArticles), dismissible Android-app hint on the dashboard; indexing requested for /blog and nine articles. Also: Alpha track tester source changed to the Google Group (pending Play's quick checks).

## [2026-10-25] ingest | Coach-only teams are a valid mode; active-team count redone
Pages touched: [[2026-10-25-active-team-means-coach-use]], [[2026-10-25-active-team-recount]], [[2026-10-23-active-team-definition]], [[2026-10-23-active-team-count]], [[overview]], [[open-questions]], [[growth-and-seo]]
Yustin corrected the assistant: a team with only the coach is not a failed onboarding — the coach can plan alone and share the lineup image. The two-member condition in the 2026-10-23 definition is dropped (decision superseded); activity now means coach use (match, event or lineup edit in 60 days), members are a separate number. Recount: 11 active of 23, nine coach-only, five with lineup edits. The "adoption is the bottleneck" claim is withdrawn from the overview; reach (search visibility) takes its place as the top risk.

## [2026-10-25] refactor | Housekeeping after Yustin's device test
Pages touched: [[web-android-parity]]
Yustin installed the app from the internal test and tested it (details not recorded). Done autonomously: ESLint now ignores Serwist's generated worker and the hook-test mock compiles, so `npm run lint` and `tsc` are clean for the first time in weeks (web commit `59852be`); Android profile screen links to the privacy policy and the account-deletion page (parity rows added — note: that ledger change landed under the mis-titled commit `d79de27` after a wrong `--amend`; content is correct). Eleven blog URLs have indexing requested; Search Console's daily quota stopped the twelfth ("URL is onbekend bij Google" for voetbal-training-oefeningen — never even discovered). Five articles remain for tomorrow.

## [2026-10-25] ingest | Autumn roadmap set; share strip decided
Pages touched: [[2026-10-25-roadmap-coach-first-autumn-2026]], [[2026-10-25-made-with-strip-on-share-images]], [[product-vision-and-roadmap]]
Yustin chose the full "Gemaakt met MyTeamPlanner" strip for the share images and asked for an adjusted roadmap plus autonomous execution. Roadmap recorded as a decision with a dated table in the vision topic: coach-first sharing, measurement, Android parity in code, PDF and parent view, search review mid November; phases 3–4 explicitly parked.

## [2026-10-25] refactor | Share strip and multi-team shipped
Pages touched: [[web-android-parity]], [[2026-10-25-made-with-strip-on-share-images]]
Web: lineup card and match report end in the green "Gemaakt met MyTeamPlanner" strip (checked in Storybook), GTM gains save_lineup, create_match and share_report; merged to production. Android: same strip drawn on the canvas (share sheet opens from the emulator, release-signed build), privacy/deletion links, and the multi-team switcher — TeamStore + getMyTeams() mirroring the web's creator-or-active-player rule, dashboard header menu, tabs rebuilt on switch; the current-player lookup is now scoped to the chosen team. Not yet released to the closed test (versionCode 5 pending the remaining ledger rows).

## [2026-10-25] refactor | Android parity ledger closed; release 1.2.0 to the closed test
Pages touched: [[web-android-parity]], [[native-app]]
In one evening, all five confirmed Android gaps were built and smoke-tested on the emulator with the release-signed build: stats rows from the lineup (unit-tested), skills editor (overall 63 for an all-50 defender), training-plan creation with exercise picker (plan "Emulator plan" with one exercise now exists in the test team), Realtime availability subscription (compiles; not observed live), multi-team switcher (single-team path verified). Bundle 1.2.0 / versionCode 5 built and uploaded to the Alpha track. Owed: exercise reordering, a two-team test account, a live Realtime check.

## [2026-10-26] refactor | Roadmap step 1 done on both clients; release 1.3.0
Pages touched: [[web-android-parity]], [[2026-10-25-roadmap-coach-first-autumn-2026]]
Web: the substitution plan has its own share card (moments, playing-time bars, strip) next to the lineup card; the match list carries a share icon per card (lineup for upcoming, report for played) that loads its data on first tap and sends a coach without a lineup to the editor; `buildShareLineupData` is now a tested helper shared by the view and the button; the strip is one atom. Merged to production. Android: same plan card on the canvas, same list actions (print-preview and share-sheet checked on the emulator with the release build); shipped as 1.3.0 / versionCode 6 to the closed test. Play approved 1.2.0 on 2026-10-25 ("App-update gepubliceerd"). Search Console accepted one more article (voetbal-training-oefeningen) before the daily quota hit again; four remain. Test data: the upcoming "Testclub G1" match in the emulator team now has a copied lineup with a two-moment plan.

## [2026-10-26] refactor | PDF export on web (roadmap step 4, first half)
Pages touched: [[web-android-parity]], [[2026-10-25-roadmap-coach-first-autumn-2026]]
Two printable A4 sheets, white on purpose (ink, not a dark share card): the lineup sheet (pitch, starting eleven, bench, substitution moments, playing minutes) and the match programme (upcoming matches per month with kick-off, gathering time, home/away, location). Export goes through html2canvas into jsPDF, loaded only on click; the file is shared through the system sheet where that works (iOS, Android) and downloaded elsewhere. A Storybook story runs that pipeline headlessly and asserts a PDF comes out, so the dependency cannot silently break. GTM event `export_pdf` with `type` programme/lineup. Android does not have it yet — ledger row added as a gap. Parent/carer read-only view (second half of step 4) not started.

## [2026-10-26] ingest | Follow link for parents (roadmap step 4 complete on web)
Pages touched: [[2026-10-26-follow-link-for-parents]], [[web-android-parity]], [[2026-10-25-roadmap-coach-first-autumn-2026]], [[index]]
Team-level read-only link: `teams.share_token`, `get_public_team_view(token)` (SECURITY DEFINER, anon), page `/volg/<token>` with programme, published lineups (names only) and last results, switch in team settings. Verified against the emulator team on the production build (good token renders, bad token says the link no longer works). Roadmap step 4 is now complete on web; Android owes the settings switch and PDF export. Next in line: the owed Android items and the mid-November search review.

## [2026-10-26] refactor | Android: follow-link switch and exercise reordering; a shared reorder bug fixed
Pages touched: [[web-android-parity]]
The Android team settings now carry the parents' follow link switch (same token format, copy and share), and plan exercises move up and down with buttons. The reorder failed on the emulator with "duplicate key value violates unique constraint training_plan_exercises_plan_id_sort_order_key": the web hook had the same single-pass update (parallel), so swapping two adjacent rows could fail there too. Both clients now write negative placeholders first, then the final order; hook test and Kotlin unit test cover it. Emulator checks: switch off clears the token in the database, on writes a fresh one that the public RPC resolves; the moved exercise keeps its place after reopening the plan.

## [2026-10-26] refactor | Android PDF export; release 1.4.0
Pages touched: [[web-android-parity]]
Lineup sheet and programme as A4 PDFs via `PdfDocument`, shared through the existing file provider; both checked in the emulator's print preview. Play approved 1.3.0 within the hour; 1.4.0 (versionCode 7: PDF, follow-link switch, reordering) uploaded to the closed test. Housekeeping: Android commit `5644046` carries the PDF code under the title "chore: release 1.4.0" after a shell-quoting slip (a double-quoted Dutch label inside the message); the real bump is `c8c4d9a`. Roadmap step 4 is now complete on both clients; what is left on Android is verification, not features.

## [2026-10-26] ingest | Last Android checks done; two Realtime bugs; winter roadmap
Pages touched: [[2026-10-26-roadmap-extension-winter-2026-27]], [[product-vision-and-roadmap]], [[2026-10-25-roadmap-coach-first-autumn-2026]], [[web-android-parity]], [[index]]
The test account got a second team (3 players, 1 match); the Android switcher lists both, switches the data and keeps the choice after a restart. The Realtime check failed first and found two bugs: (1) the `supabase_realtime` publication contained no tables, so `postgres_changes` never fired for availability or event attendance on web either — fixed by migration `20261026110000`; (2) Android used Ktor's Android engine, which has no WebSocket capability ("Engine doesn't support WebSocketCapability") — switched to OkHttp, release 1.4.1 (versionCode 8) replaces 1.4.0 in review. After both, the availability count on the emulator changed within seconds of a database write. Search Console: one more article accepted before the quota; three remain. Roadmap extended for the winter: measure first, let the follow link grow (calendar feed, availability by link), season-half review card, hygiene, Play production when the group reaches twelve.

## [2026-11-09] query | November reading: search caught up, usage flat
Pages touched: [[2026-11-09-search-and-usage-reading]] (new note), [[growth-and-seo]], [[2026-10-25-active-team-recount]], `index.md`
Search Console via Yustin's Chrome: 21 pages indexed (3 on 2026-10-25), all blog articles in; 25 clicks / 1,130 impressions in 14 days, 10 clicks on the substitution-schedule article. The feature pages opstellingen, trainingen and wedstrijden had never been crawled — indexing requested. Supabase: 9 real active teams (the October 11 included the emulator team; corrected), 3 new real teams, both follow-link tokens belong to emulator teams. GTM funnel still unread.

## [2026-11-09] refactor | Growth push: tools, tester recruitment, GTM gap, KNVB formats
Pages touched: [[2026-11-09-knvb-youth-match-formats]] (new decision), [[growth-and-seo]], [[native-app]], [[web-android-parity]], `index.md`
Live: blog CTAs with the share card, tester recruitment (dashboard card, share button, `/android`), GTM version 3 forwarding all app events to GA4 — they had never reached it. Testers: 1 of 12. On branch `feature/knvb-youth-formats` (web and Android): KNVB youth formats, free schedule and lineup tools, `/maak` on the share strip, search tuning. Blog content corrected the same day: no KNVB youth category plays 7 v 7. The production migration was refused by the permission filter and waits for Yustin.

## [2026-11-09] refactor | KNVB formats and free tools live
Pages touched: [[2026-11-09-knvb-youth-match-formats]] (accepted), [[web-android-parity]], [[growth-and-seo]], `index.md`
Yustin approved the migration; it added `jo12_jo11`, `jo10`, `jo9_jo8` and tagged 28 exercises. Web merged and live: team types, `/tools/wisselschema` (checked on production: 4 moments for a JO11 team of ten, `tool_generate` in the dataLayer), `/tools/opstelling`, `/maak`. Android merged to `main`, release owed. GTM import for the `tool_*` events waits for the Chrome connection; file in `docs/analytics/`.

## [2026-11-09] refactor | Android 1.5.0 built; enum bug found on the emulator
Pages touched: [[web-android-parity]]
Release-signed 1.5.0 (versionCode 9) smoke-tested: settings list the KNVB types, the legacy team shows "JO11 - JO9 (7 tegen 7)", a JO10 team gets 2-2-1/1-3-1/2-1-2. Switching the second test team to `jo10` broke the match list: the `TeamType` enum in `data/model/Team.kt` did not know the value, so 1.4.1 fails on any team with a new type. Fixed with all values plus a fallback serializer (Android `679df0b`, unit-tested). Upload to the closed test waits for the Chrome connection. Test data: "Emulator tweede team" is now `jo10`.

## [2026-11-09] refactor | GTM version 4; Android 1.5.0 submitted
Pages touched: [[web-android-parity]], [[growth-and-seo]]
GTM container version 4 adds the `tool_*` events and their `tool`, `format`, `players` parameters to the GA4 app-events tag. Android 1.5.0 (versionCode 9) uploaded to the Alpha track with Dutch release notes and sent for review after Play's quick checks; no errors or device-support changes.

## [2026-11-09] refactor | No social posting via Yustin's accounts
Pages touched: [[native-app]]
Reddit was blocked in both browsers; while Facebook groups were being searched, Yustin stopped it: tester recruitment and growth do not run through his personal social media. Nothing was posted or joined. Recruitment continues through the dashboard card, share button and `/android`.

## [2026-11-09] refactor | Lineup as text and season review card on both clients
Pages touched: [[web-android-parity]]
Two winter-roadmap rows built ahead of December, on web (live) and Android (`main`, after 1.5.0): lineup as plain text for group chats, grouped keeper/defence/midfield/attack with bench and substitutions; and the season review card (record, goals, top three scorers and assisters, most available players among regular responders) shared from the statistics page, subtitled "tot de winterstop" in December and January. GTM import file gained `share_lineup_text` and `share_season_review` but is not re-imported yet. Yustin wants this project kept apart from his private accounts.

## [2026-11-09] refactor | Tool landing pages per KNVB format
Pages touched: [[growth-and-seo]]
Eight format pages for the two free tools and the overview article "Speelvormen jeugdvoetbal", live. Chosen from the growth options as the first lever because the tools need search traffic before the tool-to-account handoff matters. Next candidate: carry the tool's names and format into a new account.

## [2026-11-09] refactor | Free tools hand their players to a new team
Pages touched: [[onboarding-and-conversion]]
"Bewaar mijn team" in both tools saves the roster locally; create-team and the empty dashboard pick it up. Live. Second growth lever after the format pages: search brings coaches to a tool, the handoff removes the empty-team step.

## [2026-11-09] refactor | Follow-link offer after sharing; club-site widget
Pages touched: [[growth-and-seo]], [[web-android-parity]]
Two in-product spread levers, live on web: the follow-link offer after a lineup share (also Android `main`, checked end to end on the emulator, which switched the test team's link on) and the embeddable team widget with copyable code in the follow-link settings. The widget shows no lineups or names on purpose. GTM import file now also carries `copy_embed_code` and a `source` parameter on `enable_follow_link`; not yet imported.

## [2026-11-09] refactor | Public exercise pages; GTM version 5
Pages touched: [[growth-and-seo]], [[training-content]]
The exercise library is now public and indexable at `/voetbaloefeningen` (79 exercise pages, hub, six age-group pages), with a sign-up prompt that returns the coach to the exercise. Anon read was already allowed by RLS, so no migration. The GTM import with all events since version 4 plus `exercise_cta_click` was imported and published as container version 5 at Yustin's request.

## [2026-11-10] refactor | Calendar subscription on the follow link
Pages touched: [[growth-and-seo]], [[web-android-parity]]
Parents can subscribe to the team's matches from the follow page (`.ics` feed, Apple, Google or copied link). Live on web; nothing owed on Android because the follow page is web-only. `calendar_subscribe` added to the GTM import file; the container still has to be re-imported for it.

## [2026-11-10] refactor | Reminder for players who have not answered
Pages touched: [[growth-and-seo]], [[web-android-parity]]
Coaches can share one ready-made reminder naming the players who have not answered for an upcoming match, with a link to the match. Live on web; Android owes the same button. `availability_reminder` added to the GTM import file; the container still has to be re-imported, together with `calendar_subscribe`.

## [2026-11-11] refactor | GTM version 6
Pages touched: [[growth-and-seo]]
GTM import with `calendar_subscribe` and `availability_reminder` merged (only the "App events (GA4)" trigger changed) and published as container version 6 at Yustin's request.

## [2026-11-20] refactor | Second Android tester
Pages touched: [[native-app]]
A second tester was added straight to the Google Group at Yustin's request and emailed the opt-in steps: 2 of the 12 needed for production access.

## [2026-11-26] refactor | SEO check
Pages touched: [[growth-and-seo]]
Search Console reading for 28 days: 107 clicks and 6,770 impressions, four times the clicks of 9 November. Only 28 pages indexed; 98 new exercise, age-group and format pages were crawled but not indexed, most likely because they are thin.

## [2026-11-26] refactor | Coaching guides on the exercise pages
Pages touched: [[growth-and-seo]]
To get the 98 crawled-but-unindexed pages indexed, every exercise and age-group page got unique coaching copy and FAQ schema, plus title and description fixes site-wide. Search Console validation started; result in the December reading.

## [2026-12-03] refactor | SEO check
Pages touched: [[growth-and-seo]]
Indexed pages went from 28 to 124 after the coaching guides; 126 clicks and 9,730 impressions in 28 days. The gap is now click-through and positions 8 to 10, not indexing.

## [2026-12-03] refactor | SEO follow-up for click-through
Pages touched: [[growth-and-seo]]
Lineup tool page strengthened for "opstelling maken", speelvormen article given a table and answer-first title, internal links to the age pages from every exercise, nofollow on sign-up links. Effect to be read in January.

## [2026-12-03] refactor | Competitor research
Pages touched: [[competitors]], [[onboarding-and-conversion]]
Desk research across Spond, Teamy, TeamSnap, Heja, SportEasy, Voetbal.nl and the Dutch lineup tools: none of the established apps lets a first-time player answer without an account.

## [2026-12-03] refactor | Reply without an account
Pages touched: [[onboarding-and-conversion]], [[web-android-parity]]
Team reply link with name picker, ready-made invite message, dashboard next-match block, checklist step on real sharing and funnel events built on web. The database migration and the GTM import were still waiting for Yustin's go-ahead when this was written.

## [2026-12-03] refactor | Reply link live
Pages touched: [[web-android-parity]]
Yustin approved the migration; it was applied (32 teams, each with a unique reply token) and the web release went live. Saving was checked in a rolled-back trial against production, the page with a real team token. The GTM import for the new events is still open.

## [2026-12-03] refactor | GTM version 7
Pages touched: [[onboarding-and-conversion]]
GTM import with the reply-link events merged (only the "App events (GA4)" trigger changed) and published as container version 7 at Yustin's request.

## [2026-12-09] refactor | Usage analysis
Pages touched: [[onboarding-and-conversion]]
Database reading six days after the reply link: 37 teams, 3 with an upcoming match, 11 without any match, 6 that ever saved a lineup, 2 with a second member. New teams plan one match and stop. No sign yet that players use the reply link.

## [2026-12-09] refactor | Programme step
Pages touched: [[onboarding-and-conversion]], [[web-android-parity]]
Because only 3 of 37 teams had an upcoming match, creating a team now leads to a programme step (voetbal.nl import or several matches at once) and the dashboard asks for the programme when nothing is planned. Built on develop; the release was waiting for Yustin's go-ahead when this was written. Android owes the same.

## [2026-12-09] refactor | Programme step live
Pages touched: [[web-android-parity]]
Released to production after Yustin's go-ahead. The GTM import for its four events is still open.

## [2026-12-09] refactor | GTM version 8

GTM import with the programme-step events (`create_matches_bulk`, `programme_step_view`, `programme_import_click`, `programme_skip`) merged (only the "App events (GA4)" trigger changed) and published as container version 8 at Yustin's request. The live container script contains all four names.

## [2026-12-14] refactor | SEO check
Pages touched: [[growth-and-seo]]
Clicks in 28 days 204 against 44, impressions 17.1K, position 12.0. Indexing done (124); the gap is the training queries without a page of their own (thuis, positiespel) and two pages still sharing "opstelling maken" at positions 8 to 9.

## [2026-12-14] refactor | Theme pages for thuis and positiespel
Pages touched: [[growth-and-seo]]
Two editorial exercise pages built on develop for the training queries the December SEO check found without a page; the release was waiting for Yustin's go-ahead when this was written.

## [2026-12-14] refactor | Usage reading in GA4
Pages touched: [[onboarding-and-conversion]]
First GA4 reading with the new events: search brings nearly all visitors, the programme step gets new teams to add matches, but the reply link has been shared once and never opened, and answers are still coach-entered.

## [2026-12-14] refactor | Invite step after the programme
Pages touched: [[onboarding-and-conversion]], [[web-android-parity]]
New teams paste their squad and share the reply link right after adding matches. Built on develop; the release was waiting for Yustin's go-ahead when this was written. Android owes the same.

## [2026-12-14] refactor | GTM version 9

GTM import with the invite-step events (`share_step_view`, `share_step_skip`, `add_players_bulk`) merged (only the "App events (GA4)" trigger changed) and published as container version 9 at Yustin's request. The live container script contains all three names.

## [2026-12-22] query | SEO and usage check December 22
Pages touched: [[growth-and-seo]]
Search Console and GA4 read: clicks doubled over 28 days, the tool page now owns "opstelling maken", the theme pages are indexed, and the reply link got its first real use. The GA4 dip of 18 Dec was low traffic, not a tracking fault.

## [2026-12-22] refactor | Coordination theme page
Pages touched: [[growth-and-seo]]
Third theme page, for the oog-voet coördinatie queries found in the December 22 reading. Built on develop; the release waits for Yustin's go-ahead.

## [2026-12-22] refactor | Season restart prompt
Pages touched: [[onboarding-and-conversion]], [[web-android-parity]]
Coaches who played before and have nothing planned get a restart card in the winter break and the summer, leading to the import and then the reply link. Built on develop; release and GTM import wait for Yustin's go-ahead. Android owes the same.

## [2026-12-22] refactor | GTM version 10
Pages touched: [[onboarding-and-conversion]]
GTM import with the season restart events (`restart_block_view`, `restart_block_click`) merged (only the "App events (GA4)" trigger changed) and published as container version 10 at Yustin's request. The live container script contains both names. The season restart prompt itself went live the same day (merge de98f97).

## [2026-12-28] query | Analysis December 28
Pages touched: [[onboarding-and-conversion]], [[growth-and-seo]]
Search Console, GA4 and the database read. Main finding: coaches fill in availability for the whole squad themselves; players hardly answer on their own. New teams mostly stop after one match. "Intensieve conditietraining" is a new search opportunity. The restart prompt has no data yet because no target coach signed in over Christmas.

## [2026-12-28] build | Conditioning theme page
Pages touched: [[growth-and-seo]]
Built `/voetbaloefeningen/thema/conditie` at Yustin's request, aimed at "intensieve conditietraining". Not yet live.

## [2026-12-30] build | Android catches up on six features
Pages touched: [[web-android-parity]]
Reminder, reply link, next-match block, programme step, invite step and season restart card built on Android at Yustin's request, without a release. The create-team screen was missing and came along. Testing on the emulator exposed silent save failures and UTC times in the existing app; fixed in code, unreleased.

## [2026-12-30] build | Android 1.6.0 submitted
Pages touched: [[web-android-parity]]
Version 1.6.0 (versionCode 10) submitted to the closed test at Yustin's request; in review. 1.5.0 is live there. Three of the twelve testers needed for production are opted in.
