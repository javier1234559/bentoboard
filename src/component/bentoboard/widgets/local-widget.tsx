"use client";

import { CloudSun } from "lucide-react";

import { WidgetShell } from "@/component/bentoboard/widget-shell";

export function LocalWidget() {
  return (
    <WidgetShell
      className="min-h-[180px]"
      header={
        <div className="flex w-full items-center justify-between">
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Local
          </div>
          <CloudSun className="h-4 w-4 text-muted-foreground" />
        </div>
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[32px] font-semibold leading-[34px] tracking-[-0.03em] text-foreground">
            72°
          </div>
          <div className="mt-1 text-sm font-semibold text-foreground">
            San Francisco
          </div>
        </div>

        <div className="mt-2 h-10 w-10 rounded-xl bg-muted" />
      </div>

      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between text-[12px] text-muted-foreground">
          <span>London</span>
          <span className="font-semibold text-foreground/80">18:42</span>
        </div>
        <div className="mt-1 flex items-center justify-between text-[12px] text-muted-foreground">
          <span>Tokyo</span>
          <span className="font-semibold text-foreground/80">03:42</span>
        </div>
      </div>
    </WidgetShell>
  );
}

