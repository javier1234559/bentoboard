"use client";

import { CalendarClock } from "lucide-react";

import { Button } from "@/component/ui/button";
import { WidgetShell } from "@/component/bentoboard/widget-shell";
import { cn } from "@/utils/cn";

type ScheduleItem = {
  time: string;
  title: string;
  meta?: string;
  active?: boolean;
};

const items: ScheduleItem[] = [
  { time: "09:00", title: "Product sync" },
  { time: "11:00", title: "Client call", meta: "Active now", active: true },
  { time: "14:00", title: "Design review" },
];

export function ScheduleWidget() {
  return (
    <WidgetShell
      className="min-h-[184px]"
      header={
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <CalendarClock className="h-4 w-4" />
            </div>
            <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
              Schedule
            </div>
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-2">
        {items.map((s) => (
          <div
            key={`${s.time}-${s.title}`}
            className={cn(
              "flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-card px-3 py-2",
              s.active && "border-primary/30 bg-accent/60"
            )}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 text-[12px] font-semibold text-muted-foreground">
                {s.time}
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">{s.title}</div>
                {s.meta ? (
                  <div className="text-[12px] text-primary">{s.meta}</div>
                ) : null}
              </div>
            </div>

            {s.active ? (
              <Button
                size="sm"
                variant="secondary"
                className="h-7 rounded-full bg-primary px-3 text-[12px] font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Join Meet
              </Button>
            ) : null}
          </div>
        ))}
      </div>
    </WidgetShell>
  );
}

