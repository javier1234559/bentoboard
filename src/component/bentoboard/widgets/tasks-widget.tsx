"use client";

import { CheckCircle2, Circle, MoreHorizontal, Plus } from "lucide-react";

import { Badge } from "@/component/ui/badge";
import { Button } from "@/component/ui/button";
import { WidgetShell } from "@/component/bentoboard/widget-shell";
import { cn } from "@/utils/cn";

type TaskItem = {
  title: string;
  state: "done" | "active" | "overdue";
  tag?: string;
  due?: string;
};

const tasks: TaskItem[] = [
  { title: "Review Q3 metrics", state: "done", tag: "Today" },
  { title: "Finalize onboarding flow", state: "active", tag: "Today" },
  { title: "Call with design team", state: "overdue", due: "Overdue" },
];

export function TasksWidget() {
  return (
    <WidgetShell
      className="min-h-[184px]"
      header={
        <div className="flex w-full items-center justify-between">
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Tasks
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full"
            aria-label="More"
          >
            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-2">
        {tasks.map((t) => (
          <div
            key={t.title}
            className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-card px-3 py-2"
          >
            <div className="flex min-w-0 items-center gap-2">
              {t.state === "done" ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <Circle
                  className={cn(
                    "h-4 w-4",
                    t.state === "overdue" ? "text-rose-500" : "text-muted-foreground"
                  )}
                />
              )}
              <div className="truncate text-sm text-foreground">{t.title}</div>
            </div>
            <div className="flex items-center gap-2">
              {t.tag ? (
                <Badge variant="outline" className="text-[11px]">
                  {t.tag}
                </Badge>
              ) : null}
              {t.due ? (
                <Badge variant="danger" className="text-[11px]">
                  {t.due}
                </Badge>
              ) : null}
            </div>
          </div>
        ))}

        <button
          type="button"
          className="mt-1 flex items-center gap-2 rounded-lg border border-dashed border-border/80 bg-muted/40 px-3 py-2 text-sm text-muted-foreground hover:bg-muted/60"
        >
          <Plus className="h-4 w-4" />
          Add a new task...
        </button>
      </div>
    </WidgetShell>
  );
}

