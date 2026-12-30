"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Smartphone, X } from "lucide-react";
import { isHintDismissed, dismissHint } from "@/lib/onboarding";
import { trackEvent } from "@/lib/gtm";
import { TEST_DAYS, TESTERS_LEFT, TESTERS_NEEDED } from "@/lib/android-testing";
import { TesterShareButton } from "@/components/molecules/TesterShareButton";
import { cn } from "@/lib/utils";

/**
 * Shared by every placement, so closing the request once hides it everywhere.
 * A new key asks people who closed an earlier request one more time.
 */
export const ANDROID_APP_HINT_KEY = "android_tester_2027_01";

interface AndroidAppHintProps {
  /** Where the request sits, sent along with the GTM events. */
  placement: "dashboard" | "after_share" | "tool" | "blog";
  /**
   * Only show on Android devices. Without it the request shows everywhere
   * except iOS, because coaches often use a desktop next to an Android phone.
   */
  androidOnly?: boolean;
  /** Override platform detection (used by stories/tests). */
  forceVisible?: boolean;
  className?: string;
}

const subscribe = () => () => {};
const serverSnapshot = () => true;

function isSupportedDevice(androidOnly: boolean): boolean {
  if (typeof navigator === "undefined") return false;
  if (androidOnly) return /Android/.test(navigator.userAgent);
  return !/iPhone|iPad|iPod/.test(navigator.userAgent);
}

/**
 * Dismissible request to join the Google Play closed test, with a way to
 * forward it to the team. Hidden after the user closes it.
 */
export function AndroidAppHint({
  placement,
  androidOnly = false,
  forceVisible = false,
  className,
}: AndroidAppHintProps) {
  const dismissed = useSyncExternalStore(
    subscribe,
    useCallback(() => isHintDismissed(ANDROID_APP_HINT_KEY), []),
    serverSnapshot,
  );
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;
  if (!forceVisible && (dismissed || !isSupportedDevice(androidOnly))) return null;

  function handleDismiss() {
    dismissHint(ANDROID_APP_HINT_KEY);
    trackEvent("android_tester_hint_dismiss", { placement });
    setHidden(true);
  }

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border border-primary-200 bg-primary-50 p-4",
        className,
      )}
    >
      <Smartphone className="mt-0.5 size-5 shrink-0 text-primary-600" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-primary-900">
          Nog {TESTERS_LEFT} testers nodig voor de Android-app
        </p>
        <p className="mt-0.5 text-sm text-primary-700">
          Google zet MyTeamPlanner pas in de Play Store als {TESTERS_NEEDED} mensen de app{" "}
          {TEST_DAYS} dagen testen. Heb jij of iemand in je team Android? Meedoen is gratis.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href="/android"
            onClick={() => trackEvent("android_tester_hint_click", { placement })}
            className="inline-flex min-h-[44px] items-center rounded-lg bg-primary-700 px-4 text-sm font-semibold text-white hover:bg-primary-800"
          >
            Ik doe mee
          </Link>
          <TesterShareButton placement={placement} />
        </div>
      </div>
      <button
        onClick={handleDismiss}
        className="flex size-11 shrink-0 items-center justify-center rounded-md text-primary-400 hover:bg-primary-100 hover:text-primary-600 -mr-2 -mt-2"
        aria-label="Sluiten"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
