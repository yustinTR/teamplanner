const CHECKLIST_DISMISSED_KEY = "onboarding_checklist_dismissed";
const INVITE_SHARED_KEY = "onboarding_invite_shared";
const HINT_PREFIX = "hint_dismissed_";

function getItem(key: string): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(key) === "true";
}

function setItem(key: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, "true");
}

export function isChecklistDismissed(): boolean {
  return getItem(CHECKLIST_DISMISSED_KEY);
}

export function dismissChecklist(): void {
  setItem(CHECKLIST_DISMISSED_KEY);
}

/** True once the coach actually shared or copied a team link (not just looked at it). */
export function hasSharedInvite(): boolean {
  return getItem(INVITE_SHARED_KEY);
}

export function markInviteShared(): void {
  setItem(INVITE_SHARED_KEY);
}

export function isHintDismissed(hintKey: string): boolean {
  return getItem(`${HINT_PREFIX}${hintKey}`);
}

export function dismissHint(hintKey: string): void {
  setItem(`${HINT_PREFIX}${hintKey}`);
}
