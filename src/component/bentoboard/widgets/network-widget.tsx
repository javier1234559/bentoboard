"use client";

import { Users } from "lucide-react";

import { Button } from "@/component/ui/button";
import { WidgetShell } from "@/component/bentoboard/widget-shell";

type NetworkRow = {
  initials: string;
  name: string;
  text: string;
};

const rows: NetworkRow[] = [
  { initials: "EM", name: "Elena M.", text: "Alex, great article on..." },
  { initials: "TR", name: "Tech Recruiter", text: "Opportunity at stealth..." },
  { initials: "JS", name: "Jordan S.", text: "Quick intro to a PM..." },
];

export function NetworkWidget() {
  return (
    <WidgetShell
      className="min-h-[180px]"
      header={
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Users className="h-4 w-4" />
          </div>
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Network
          </div>
        </div>
      }
      footer={
        <div className="flex gap-2">
          <Button className="h-8 flex-1 rounded-full text-[12px] font-semibold">
            Accept All
          </Button>
          <Button
            variant="secondary"
            className="h-8 flex-1 rounded-full bg-muted text-[12px] font-semibold text-foreground hover:bg-muted/80"
          >
            View List
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-2">
        {rows.map((r) => (
          <div
            key={r.name}
            className="flex items-start gap-3 rounded-lg border border-border/70 bg-card px-3 py-2"
          >
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-semibold text-foreground">
              {r.initials}
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-foreground">
                {r.name}
              </div>
              <div className="truncate text-[12px] text-muted-foreground">
                {r.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </WidgetShell>
  );
}

