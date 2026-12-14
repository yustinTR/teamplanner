"use client";

import { useId, useState } from "react";
import { Button } from "@/components/atoms/Button";
import { Textarea } from "@/components/atoms/Textarea";
import { addPlayersLabel, parsePlayerNames } from "@/lib/team-roster";

interface QuickPlayersFormProps {
  /** Names already on the roster; pasted duplicates are skipped. */
  existingNames?: string[];
  onSubmit: (names: string[]) => Promise<void> | void;
}

/**
 * Paste or type the whole squad at once, one name per line. Meant for the
 * first minutes after creating a team, when the coach has the list in the
 * team chat and nobody on the roster yet.
 */
export function QuickPlayersForm({ existingNames = [], onSubmit }: QuickPlayersFormProps) {
  const id = useId();
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const names = parsePlayerNames(text, existingNames);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (names.length === 0) return;
    setSaving(true);
    setError(null);
    try {
      await onSubmit(names);
      setText("");
    } catch {
      setError("Opslaan lukte niet. Probeer het nog een keer.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor={`${id}-names`} className="text-sm font-medium text-neutral-800">
          Namen van je spelers
        </label>
        <p id={`${id}-hint`} className="mt-0.5 text-sm text-muted-foreground">
          Eén naam per regel. Plakken uit de groepsapp mag ook.
        </p>
        <Textarea
          id={`${id}-names`}
          aria-describedby={`${id}-hint`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          placeholder={"Daan\nSem\nLuuk"}
          autoComplete="off"
          className="mt-2"
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <Button type="submit" className="w-full" disabled={names.length === 0 || saving}>
        {saving ? "Bezig met opslaan…" : addPlayersLabel(names.length)}
      </Button>
    </form>
  );
}
