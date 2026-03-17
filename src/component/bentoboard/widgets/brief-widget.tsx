"use client";

import { Sparkles } from "lucide-react";

import { Button } from "@/component/ui/button";
import { WidgetShell } from "@/component/bentoboard/widget-shell";

export function BriefWidget() {
  return (
    <WidgetShell
      className="min-h-[184px]"
      header={
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Brief
          </div>
        </div>
      }
    >
      <div className="text-sm leading-5 text-foreground">
        You have <span className="font-semibold text-foreground">3 meetings</span>{" "}
        today, <span className="font-semibold text-primary">5 urgent items</span>,
        and <span className="font-semibold text-foreground">2 client messages</span>{" "}
        waiting for a reply. Focus on{" "}
        <span className="font-semibold text-primary">onboarding review</span> before
        noon.
      </div>

      <div className="mt-auto flex items-center justify-between pt-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">
          OPTIMAL
        </div>
        <Button
          className="h-8 rounded-full bg-foreground px-4 text-[12px] font-semibold text-background hover:bg-foreground/90"
          size="sm"
        >
          Read detail
        </Button>
      </div>
    </WidgetShell>
  );
}

