"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { getReplyUrl } from "@/lib/utils";
import { replyInviteText } from "@/lib/team-reply";
import { markInviteShared } from "@/lib/onboarding";
import { trackEvent } from "@/lib/gtm";

interface ReplyLinkShareProps {
  teamName: string;
  replyToken: string;
  /** Where the coach shares from, for measurement ("settings", "dashboard", "onboarding"). */
  source: string;
  /** Hide the message preview where space is tight. */
  compact?: boolean;
  /** Shows "Nieuwe link maken" when given; the old link stops working. */
  onReset?: () => void;
  resetting?: boolean;
  onShared?: () => void;
}

/**
 * The team's "reageerlink" with a ready-made message for the team chat:
 * players and parents answer availability through it without an account.
 */
export function ReplyLinkShare({ teamName, replyToken, source, compact, onReset, resetting, onShared }: ReplyLinkShareProps) {
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const previewText = replyInviteText(teamName, `myteamplanner.nl/reageer/…`);

  function done(method: string) {
    markInviteShared();
    trackEvent("reply_link_share", { source, method });
    onShared?.();
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(replyInviteText(teamName, getReplyUrl(replyToken)));
    done("clipboard");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleShare() {
    const text = replyInviteText(teamName, getReplyUrl(replyToken));
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ text });
        done("native");
      } catch {
        // Share sheet closed without sharing.
      }
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    done("whatsapp");
  }

  return (
    <div className="space-y-3">
      {!compact && (
        <p className="whitespace-pre-line rounded-lg bg-neutral-50 p-3 text-sm text-neutral-700">{previewText}</p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1 gap-2" onClick={handleShare}>
          <Share2 className="size-4" />
          Deel in de groepsapp
        </Button>
        <Button variant="outline" className="flex-1 gap-2" onClick={handleCopy}>
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? "Gekopieerd" : "Kopieer bericht"}
        </Button>
      </div>
      {onReset &&
        (confirmReset ? (
          <div className="space-y-3 rounded-lg border border-border p-4">
            <p className="text-sm text-neutral-700">
              De oude link werkt dan niet meer. Deel daarna de nieuwe link opnieuw.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                variant="outline"
                className="flex-1"
                disabled={resetting}
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
              >
                Ja, nieuwe link
              </Button>
              <Button variant="ghost" className="flex-1" onClick={() => setConfirmReset(false)}>
                Annuleer
              </Button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="-mx-1 min-h-[44px] px-1 text-sm font-medium text-primary-700 hover:underline"
          >
            Nieuwe link maken
          </button>
        ))}
    </div>
  );
}
