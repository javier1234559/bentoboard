"use client";

import { Mail } from "lucide-react";

import { Button } from "@/component/ui/button";
import { WidgetShell } from "@/component/bentoboard/widget-shell";

type InboxRow = {
  initials: string;
  name: string;
  subject: string;
  snippet: string;
  dot?: boolean;
};

const rows: InboxRow[] = [
  {
    initials: "SJ",
    name: "Sarah Jenkins",
    subject: "Q3 Final Report Attached",
    snippet: "Sharing the updated deck and notes...",
    dot: true,
  },
  {
    initials: "AW",
    name: "AWS Notice",
    subject: "Billing estimate for Oct",
    snippet: "Your latest usage projection is ready.",
    dot: true,
  },
  {
    initials: "EM",
    name: "Elena M.",
    subject: "Quick question",
    snippet: "Can we move the review earlier?",
  },
];

export function InboxWidget() {
  return (
    <WidgetShell
      className="min-h-[180px]"
      header={
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Mail className="h-4 w-4" />
          </div>
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Inbox
          </div>
        </div>
      }
      footer={
        <Button
          variant="secondary"
          className="h-8 w-full rounded-full bg-muted text-[12px] font-semibold text-foreground hover:bg-muted/80"
        >
          Open Inbox
        </Button>
      }
    >
      <div className="flex flex-col gap-2">
        {rows.slice(0, 3).map((r) => (
          <div
            key={r.subject}
            className="flex items-start gap-3 rounded-lg border border-border/70 bg-card px-3 py-2"
          >
            <div className="relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-semibold text-foreground">
              {r.initials}
              {r.dot ? (
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary" />
              ) : null}
            </div>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="truncate text-sm font-semibold text-foreground">
                  {r.name}
                </div>
              </div>
              <div className="truncate text-[12px] text-muted-foreground">
                {r.subject}
              </div>
              <div className="truncate text-[12px] text-muted-foreground/80">
                {r.snippet}
              </div>
            </div>
          </div>
        ))}
      </div>
    </WidgetShell>
  );
}

