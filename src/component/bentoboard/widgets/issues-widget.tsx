"use client";

import { Bug, Plus } from "lucide-react";

import { Badge } from "@/component/ui/badge";
import { Button } from "@/component/ui/button";
import { WidgetShell } from "@/component/bentoboard/widget-shell";

type IssueRow = {
  code: string;
  title: string;
  status: "In Progress" | "To Do";
};

const rows: IssueRow[] = [
  { code: "ENG-142", title: "Add OAuth providers", status: "In Progress" },
  { code: "ENG-145", title: "Fix dashboard overflow", status: "To Do" },
  { code: "ENG-151", title: "Refactor settings panel", status: "To Do" },
];

export function IssuesWidget() {
  return (
    <WidgetShell
      className="min-h-[180px]"
      header={
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Bug className="h-4 w-4" />
          </div>
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Issues
          </div>
        </div>
      }
      footer={
        <Button
          variant="secondary"
          className="h-8 w-full rounded-full bg-muted text-[12px] font-semibold text-foreground hover:bg-muted/80"
        >
          <Plus className="h-4 w-4" />
          Create Issue
        </Button>
      }
    >
      <div className="flex flex-col gap-2">
        {rows.map((r) => (
          <div
            key={r.code}
            className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-card px-3 py-2"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-muted-foreground">
                {r.code}
              </div>
              <div className="truncate text-sm font-semibold text-foreground">
                {r.title}
              </div>
            </div>
            <Badge
              variant={r.status === "In Progress" ? "accent" : "outline"}
              className="shrink-0"
            >
              {r.status}
            </Badge>
          </div>
        ))}
      </div>
    </WidgetShell>
  );
}

