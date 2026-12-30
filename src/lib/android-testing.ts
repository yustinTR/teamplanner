/**
 * Google Play closed test. A personal developer account needs 12 testers
 * opted in for 14 days before the app may go to production.
 */
const GROUP_PAGE_URL = "https://groups.google.com/g/myteamplanner-android-testers";

/**
 * Goes through the Google sign-in first: signed-out visitors get "no access"
 * on the group page itself, without a way to join.
 */
export const TESTER_GROUP_URL =
  `https://accounts.google.com/ServiceLogin?continue=${encodeURIComponent(GROUP_PAGE_URL)}`;
export const TESTER_OPT_IN_URL = "https://play.google.com/apps/testing/nl.myteamplanner.app";
/** Only opens for Google accounts that opted in as a tester. */
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=nl.myteamplanner.app";
export const ANDROID_PAGE_URL = "https://www.myteamplanner.nl/android";
export const TESTERS_NEEDED = 12;
export const TEST_DAYS = 14;

/** Opted-in testers according to the Play Console on 2026-12-30; update by hand. */
export const TESTERS_JOINED = 3;
export const TESTERS_LEFT = Math.max(TESTERS_NEEDED - TESTERS_JOINED, 0);

export const TESTER_SHARE_TEXT =
  `Gebruik je Android? Help MyTeamPlanner de Play Store in: Google zoekt ${TESTERS_NEEDED} testers ` +
  `die de app ${TEST_DAYS} dagen op hun telefoon hebben. Gratis en zo geregeld: ${ANDROID_PAGE_URL}`;

export function whatsAppShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
