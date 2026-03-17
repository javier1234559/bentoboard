"use client";

import { Hash } from "lucide-react";

import { Button } from "@/component/ui/button";
import { Input } from "@/component/ui/input";
import { WidgetShell } from "@/component/bentoboard/widget-shell";

type SlackRow = {
  channel: string;
  message: string;
  count: number;
};

const rows: SlackRow[] = [
  { channel: "product-updates", message: "New build deployed...", count: 3 },
  { channel: "Alex & Sarah", message: "Can you check the file?", count: 1 },
  { channel: "design", message: "Latest icons are ready.", count: 2 },
];

export function SlackWidget() {
  return (
    <WidgetShell
      className="min-h-[180px]"
      header={
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Hash className="h-4 w-4" />
          </div>
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Slack
          </div>
        </div>
      }
    >
      <div className="flex flex-1 flex-col gap-2">
        {rows.map((r) => (
          <div
            key={r.channel}
            className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-card px-3 py-2"
          >
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-foreground">
                #{r.channel}
              </div>
              <div className="truncate text-[12px] text-muted-foreground">
                {r.message}
              </div>
            </div>
            <div className="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary/10 px-2 text-[11px] font-semibold text-primary">
              {r.count}
            </div>
          </div>
        ))}

        <div className="mt-auto flex items-center gap-2 pt-2">
          <Input
            className="h-8 rounded-full bg-card text-sm"
            placeholder="Quick reply..."
          />
          <Button
            size="sm"
            variant="secondary"
            className="h-8 rounded-full bg-muted px-3 text-[12px] font-semibold text-foreground"
          >
            Send
          </Button>
        </div>
      </div>
    </WidgetShell>
  );
}

