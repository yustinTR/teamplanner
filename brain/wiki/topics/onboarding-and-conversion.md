---
type: topic
title: Onboarding and conversion
created: 2026-10-23
updated: 2026-12-09
tags: [onboarding, conversion, landing-page, ux]
sources: ["[[2026-02-26-onboarding-checklist-hints-design]]", "[[2026-03-02-growth-seo-viral-design]]", "[[2026-03-04-landing-page-conversion-design]]"]
---

# Onboarding and conversion

## Where we stand

The funnel is: search or shared link → landing page → register → create team → add players → share invite → players tap availability. Each step has a source:

- **Landing page** ([[2026-03-04-landing-page-conversion-design]]): animated hero demo, live team counter, sticky mobile CTA, trust strip *"Gratis · Geen creditcard · Klaar in 30 seconden"*. Fictional quotes removed the same day ([[2026-03-04-landing-page-shows-the-app]]).
- **Coach onboarding** ([[2026-02-26-onboarding-checklist-hints-design]]): four-step checklist on the dashboard ending in "share the invite link", plus one-time hints at the availability grid, lineup editor, substitution plan and match stats. State in `localStorage` ([[2026-02-26-onboarding-state-in-localstorage]]).
- **Player onboarding** ([[2026-03-02-growth-seo-viral-design]]): the invite link previews in WhatsApp with the team name and lands on *"Coach X nodigt je uit voor Team Y"*; a `join_team` RPC and e-mail templates exist since 2026-02-25 (`supabase/migrations/20260225080855_*`).
- **Voetbal.nl import** shortens "add players" and "plan matches" for teams that exist on voetbal.nl ([[voetbal-nl-integration]]).

- **Tool-to-team handoff (2026-11-09)**: names, format and team name typed into a free tool travel through sign-up in localStorage (7 days) and fill the first team: create-team prefills name and team type and adds the players unless the coach unticks it; the empty dashboard says the players are waiting. Measured with `tool_cta_click` → `tool_handoff_used` (GTM import file updated, not yet imported). Not verified end to end in a browser: that needs a real sign-up on production; covered by a hook test and a story.

## Requirements

- A coach must reach a shared invite link without documentation; a player must reach their first availability tap from a WhatsApp message in one flow.
- Social proof must be real.

## Decisions

- [[2026-02-26-onboarding-state-in-localstorage]]
- [[2026-03-04-landing-page-shows-the-app]]

## Risks and tensions

- **The one funnel number we have is bad.** 20 of 22 teams never got a second member with an account ([[2026-10-23-active-team-count]]). Whether coaches never share the link, players do not open it, or registration stops them is unknown; GTM events exist since 2026-03-09 and could say.
- **Registration was the wall.** A player had to create an account to answer availability. Built on 2026-12-03, after Yustin said to build all five follow-ups to this number: a team "reageerlink" (`/reageer/<token>`), one link for the group chat where a player or parent taps a name and answers per upcoming match, no account. It beat a personal link per player because one message in the team chat is how coaches already work; the price is that anyone with the link can answer for anyone and sees the player names, so the coach can replace the link in settings. The account stays as an optional upgrade from that page. [[competitors]] shows no established app offers this.
- **The last checklist step is now the real event**: it completes when the coach shares or copies the reply link, or when a teammate has joined (2026-12-03). Before that it only meant "visited team settings".
- **The dashboard says what needs doing** (2026-12-03): next match, how many answered, and the reminder, or the reply link when nobody answered yet. A player answers from the dashboard.
- **The funnel is measured from 2026-12-03**: `reply_link_share`, `reply_page_view`, `reply_select_player`, `reply_answer`, `reply_join_click`. They reach GA4 since GTM container version 7 (2026-12-03).
- **Automatic reminders already existed**: a daily push to players with an account who have not answered for a match within three days ([[notifications]]). Players without an account are reached through the coach's ready-made reminder, which now links to the reply link.

- **The programme runs dry (reading of 2026-12-09).** Of 37 teams only 3 have an upcoming match, 11 never had one and 3 use the voetbal.nl import; the 10 teams of the last 30 days planned at most two matches each. Without a next match there is nothing to answer, so the reply link, the reminder and the dashboard block have nothing to show. 6 teams ever saved a lineup, 2 have a second member, 1 user has push on. 13 of 57 accounts never confirmed their email and have no team. Answers since 2026-12-03 came in per team within one to three minutes for the whole squad, which reads as the coach filling them in, not players using the link; GA4 was not checked.
- **Programme step built on 2026-12-09** in answer to that reading: creating a team now continues to `/team/programma`, with the voetbal.nl import first and a form for several matches at once (a new row continues a week later, same time, home and away alternating). The dashboard asks a coach with nothing planned for the programme. Still open from the same reading: adding players in one go (the "1 player" in new teams is the coach's own record, so half the new teams have no players), the unconfirmed email accounts, and leading to the lineup after the first match.

## Open questions

- Registration-to-first-availability conversion: what is it?
- Real coach quotes for the social-proof band: are there any yet?

- **Usage reading 2026-12-14 (GA4, 16 Nov to 13 Dec, plus database)**: 222 users, 293 sessions, 76% from organic search and 23% direct; no referral or social traffic at all. 13 `sign_up` and 10 `create_team` in GA (database: 14 accounts, 3 unconfirmed, 11 new teams). The reply link is not used: one `reply_link_share` and no `reply_page_view` or `reply_answer`, while the reply page does load the container. The 193 `set_availability` events come from 10 users (about 19 each), so answers are still entered by coaches; 65 of the 73 players who answered since 3 Dec have no account. The programme step works on a small base: since 9 Dec 4 new teams, 3 of them with matches (before, 11 of 37 teams never had one); `programme_step_view` 4, `programme_import_click` 3, `programme_skip` 1. Only 2 teams have an upcoming match, which the winter break may explain. Lineups: `save_lineup` 33 from 4 users, `share_lineup` 7 from 2.
- **Invite step (2026-12-14)**: because the reply link was shared once in four weeks and new teams often have no players to pick from, new teams now get a third step after the programme (`/team/delen`, after adding matches or the voetbal.nl import): paste the squad in one go (numbering and bullets from a chat list are stripped), then share the reply link with the ready-made message. The checklist step "Reageerlink delen" points there too. Measured as `share_step_view`, `share_step_skip`, `add_players_bulk` and the existing `reply_link_share` with source `share_step` (not yet in GTM). Skipping the programme still goes straight to the dashboard, because a link without matches gives players nothing to answer. The bet: get the link into the team chat while the coach is setting up, before the second half of the season starts in January.
- **Season restart prompt (2026-12-22)**: on 2026-12-14 only 2 of 40 teams had an upcoming match, so the second half of the season is where coaches either return or drop back to WhatsApp. A coach who played matches before and has nothing planned now sees "Klaar voor de tweede seizoenshelft?" (December to February) or "Klaar voor het nieuwe seizoen?" (June to September) on the dashboard instead of the plain "Er staat geen wedstrijd gepland" card, with the voetbal.nl import first and adding matches by hand second. The import opened from there (`?herstart=1`) ends with "Volgende: deel de reageerlink", which goes to the invite step. Teams that never played, and other months, keep the plain card. Measured as `restart_block_view` and `restart_block_click` (parameter `type` winter or new_season, `target` import or manual), in GTM since container version 10 (2026-12-22). Logic in `src/lib/season-restart.ts`. The bet: catching coaches at the moment the old programme ran out keeps the active teams active into January.
- **Who actually answers (reading 2026-12-28)**: over the last 60 days 332 availability answers on 25 matches in 15 teams. 113 of them (a third) arrived in bursts of three or more within two minutes, which is the coach ticking off the whole squad; 21 came from player accounts; GA4 counted one `reply_answer` in 28 days. In all seven new teams with answers since 4 Dec, every answer for the first match landed within 5 to 15 seconds (one team over 27 minutes): the coach fills in the list. So the earlier readings that "65 players without an account answered" counted rows, not players acting. New coaches use the app as their own attendance register next to WhatsApp, and the self-answer loop the product is built around is not yet happening. Also: 7 of the 10 teams created in the last 28 days have exactly one match and none upcoming, so most stop after the first match. The restart prompt had no `restart_block_view` by 28 Dec; none of the 14 coaches in its target group (played in the last 60 days, nothing planned) signed in since 22 Dec, so this is the holiday, not a fault — read it in the first week of January.
