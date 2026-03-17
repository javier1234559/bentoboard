"use client";

import { PlaySquare } from "lucide-react";

import { Button } from "@/component/ui/button";
import { WidgetShell } from "@/component/bentoboard/widget-shell";

type MediaRow = {
  title: string;
  author: string;
};

const rows: MediaRow[] = [
  { title: "Building a Design System", author: "Vercel" },
  { title: "Advanced Framer Motion", author: "Sam Selikoff" },
  { title: "Shipping UI with shadcn", author: "Community" },
];

export function MediaWidget() {
  return (
    <WidgetShell
      className="min-h-[180px]"
      header={
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <PlaySquare className="h-4 w-4" />
          </div>
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Media
          </div>
        </div>
      }
      footer={
        <Button
          variant="secondary"
          className="h-8 w-full rounded-full bg-muted text-[12px] font-semibold text-foreground hover:bg-muted/80"
        >
          Watch Later
        </Button>
      }
    >
      <div className="flex flex-col gap-2">
        {rows.map((r) => (
          <div
            key={r.title}
            className="flex items-center gap-3 rounded-lg border border-border/70 bg-card px-3 py-2"
          >
            <div className="h-9 w-12 shrink-0 rounded-md bg-muted" />
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-foreground">
                {r.title}
              </div>
              <div className="truncate text-[12px] text-muted-foreground">
                {r.author}
              </div>
            </div>
          </div>
        ))}
      </div>
    </WidgetShell>
  );
}

