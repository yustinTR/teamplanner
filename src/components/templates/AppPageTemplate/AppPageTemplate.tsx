import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppPageTemplateProps {
  title: ReactNode;
  /** Small line above the title, e.g. a step indicator. */
  eyebrow?: ReactNode;
  /** Line below the title, e.g. the team name or a short explanation. */
  subtitle?: ReactNode;
  /** Back link shown above the title. */
  back?: { href: string; label: string };
  /** Icon buttons on the right of the header. */
  actions?: ReactNode;
  /** Extra classes for the content area, e.g. a max width. */
  contentClassName?: string;
  children: ReactNode;
}

/**
 * Layout for an app page: the green header with title, and the content below
 * it with the same padding on every page, so nothing sticks to the header.
 */
export function AppPageTemplate({
  title,
  eyebrow,
  subtitle,
  back,
  actions,
  contentClassName,
  children,
}: AppPageTemplateProps) {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary-800 to-primary-600 px-4 pb-6 pt-5 text-white">
        {back && (
          <Link
            href={back.href}
            className="-ml-1 mb-1 inline-flex min-h-[44px] items-center gap-1 px-1 text-sm text-white/70 hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {back.label}
          </Link>
        )}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {eyebrow && <p className="mb-1 text-sm font-medium text-white/70">{eyebrow}</p>}
            <h1 className="text-2xl font-bold">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-white/80">{subtitle}</p>}
          </div>
          {actions && <div className="-mr-2 flex shrink-0 items-center gap-1">{actions}</div>}
        </div>
      </div>
      <div className={cn("px-4 pb-6 pt-4", contentClassName)}>{children}</div>
    </div>
  );
}
