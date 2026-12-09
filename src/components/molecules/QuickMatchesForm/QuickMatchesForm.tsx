"use client";

import { useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { cn } from "@/lib/utils";
import { emptyRow, isBlankRow, nextRow, rowError, type QuickMatchRow } from "@/lib/quick-matches";
import type { HomeAway } from "@/types";

interface QuickMatchesFormProps {
  /** Receives the complete rows; untouched rows are left out. */
  onSubmit: (rows: QuickMatchRow[]) => Promise<void>;
  /** How many empty rows to start with. */
  initialRows?: number;
}

const SIDES: { value: HomeAway; label: string }[] = [
  { value: "home", label: "Thuis" },
  { value: "away", label: "Uit" },
];

/**
 * Add a whole programme in one go: one compact row per match. A new row
 * continues a week later at the same time, so a season is quick to enter.
 */
export function QuickMatchesForm({ onSubmit, initialRows = 3 }: QuickMatchesFormProps) {
  const [rows, setRows] = useState<QuickMatchRow[]>(() => Array.from({ length: initialRows }, () => emptyRow()));
  const [showErrors, setShowErrors] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const filled = rows.filter((row) => !isBlankRow(row));
  const complete = filled.filter((row) => !rowError(row));

  function update(index: number, patch: Partial<QuickMatchRow>) {
    setRows((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  }

  function remove(index: number) {
    setRows((current) => (current.length > 1 ? current.filter((_, i) => i !== index) : [emptyRow()]));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFailed(false);
    if (filled.length === 0 || complete.length !== filled.length) {
      setShowErrors(true);
      return;
    }
    setSaving(true);
    try {
      await onSubmit(complete);
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <ol className="space-y-3">
        {rows.map((row, index) => {
          const error = showErrors ? rowError(row) : null;
          const number = index + 1;
          return (
            <li key={index} className="rounded-lg border border-border p-3">
              <fieldset className="space-y-2">
                <legend className="sr-only">Wedstrijd {number}</legend>
                <div className="flex gap-2">
                  <Input
                    aria-label={`Tegenstander wedstrijd ${number}`}
                    placeholder="Tegenstander"
                    value={row.opponent}
                    onChange={(e) => update(index, { opponent: e.target.value })}
                    className="min-w-0 flex-1"
                  />
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    aria-label={`Verwijder wedstrijd ${number}`}
                    className="flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-neutral-100 hover:text-danger"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <div className="flex gap-2">
                  <Input
                    type="date"
                    aria-label={`Datum wedstrijd ${number}`}
                    value={row.date}
                    onChange={(e) => update(index, { date: e.target.value })}
                    className="min-w-0 flex-1"
                  />
                  <Input
                    type="time"
                    aria-label={`Tijd wedstrijd ${number}`}
                    value={row.time}
                    onChange={(e) => update(index, { time: e.target.value })}
                    className="w-28 shrink-0"
                  />
                </div>
                <div className="flex gap-2" role="group" aria-label={`Thuis of uit, wedstrijd ${number}`}>
                  {SIDES.map((side) => (
                    <button
                      key={side.value}
                      type="button"
                      aria-pressed={row.homeAway === side.value}
                      onClick={() => update(index, { homeAway: side.value })}
                      className={cn(
                        "min-h-[44px] flex-1 rounded-lg border px-3 text-sm font-medium transition-colors",
                        row.homeAway === side.value
                          ? "border-primary-600 bg-primary-50 text-primary-800"
                          : "border-border text-muted-foreground hover:bg-accent/50"
                      )}
                    >
                      {side.label}
                    </button>
                  ))}
                </div>
                {error && <p className="text-sm text-danger">{error}</p>}
              </fieldset>
            </li>
          );
        })}
      </ol>

      <Button
        type="button"
        variant="outline"
        className="w-full gap-2"
        onClick={() => setRows((current) => [...current, nextRow(current)])}
      >
        <Plus className="size-4" />
        Nog een wedstrijd
      </Button>

      <div aria-live="polite">
        {showErrors && filled.length === 0 && (
          <p className="text-sm text-danger">Vul minstens één wedstrijd in.</p>
        )}
        {failed && <p className="text-sm text-danger">Opslaan lukte niet. Probeer het nog een keer.</p>}
      </div>

      <Button type="submit" className="w-full" disabled={saving}>
        {saving && <Loader2 className="mr-2 size-4 animate-spin" />}
        {complete.length > 1
          ? `${complete.length} wedstrijden opslaan`
          : complete.length === 1
            ? "1 wedstrijd opslaan"
            : "Wedstrijden opslaan"}
      </Button>
    </form>
  );
}
