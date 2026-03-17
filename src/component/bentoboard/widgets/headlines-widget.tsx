"use client";

import { Newspaper } from "lucide-react";

import { Button } from "@/component/ui/button";
import { WidgetShell } from "@/component/bentoboard/widget-shell";

type Headline = {
  source: string;
  title: string;
};

const items: Headline[] = [
  { source: "TECHCRUNCH", title: "OpenAI announces new reasoning models" },
  { source: "BLOOMBERG", title: "Markets rally on early rate cut expectations" },
  { source: "THE VERGE", title: "Apple's new hardware event rumors surface" },
];

export function HeadlinesWidget() {
  return (
    <WidgetShell
      className="min-h-[180px]"
      header={
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Newspaper className="h-4 w-4" />
          </div>
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Headlines
          </div>
        </div>
      }
      footer={
        <Button
          variant="secondary"
          className="h-8 w-full rounded-full bg-muted text-[12px] font-semibold text-foreground hover:bg-muted/80"
        >
          Refresh Feed
        </Button>
      }
    >
      <div className="flex flex-col gap-2">
        {items.map((h) => (
          <div
            key={h.title}
            className="rounded-lg border border-border/70 bg-card px-3 py-2"
          >
            <div className="text-[10px] font-bold tracking-[0.14em] text-muted-foreground">
              {h.source}
            </div>
            <div className="mt-0.5 line-clamp-2 text-sm font-semibold text-foreground">
              {h.title}
            </div>
          </div>
        ))}
      </div>
    </WidgetShell>
  );
}

