import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: ReactNode;
  /** Short explanation below the title. */
  description?: ReactNode;
  /** A small button or link on the right, e.g. "Toevoegen". */
  action?: ReactNode;
  /** Heading level; h2 by default. */
  as?: "h2" | "h3";
  id?: string;
  className?: string;
}

/**
 * Title of a card or section, with the same space to the content below it
 * everywhere in the app.
 */
export function SectionHeading({ title, description, action, as: Heading = "h2", id, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-4 flex items-start justify-between gap-3", className)}>
      <div className="min-w-0">
        <Heading id={id} className="text-lg font-semibold text-neutral-900">
          {title}
        </Heading>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {action && <div className="-mr-2 -mt-1.5 shrink-0">{action}</div>}
    </div>
  );
}
