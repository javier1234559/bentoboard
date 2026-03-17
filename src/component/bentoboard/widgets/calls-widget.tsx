"use client";

import { Phone, PhoneCall } from "lucide-react";

import { Button } from "@/component/ui/button";
import { WidgetShell } from "@/component/bentoboard/widget-shell";

type CallRow = {
  initials: string;
  name: string;
  type: "MT" | "WF" | "AD";
};

const rows: CallRow[] = [
  { initials: "MT", name: "Michael T.", type: "MT" },
  { initials: "WF", name: "Wife", type: "WF" },
  { initials: "AD", name: "A. Designer", type: "AD" },
];

export function CallsWidget() {
  return (
    <WidgetShell
      className="min-h-[180px]"
      header={
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Phone className="h-4 w-4" />
          </div>
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Calls
          </div>
        </div>
      }
      footer={
        <Button className="h-8 w-full rounded-full bg-emerald-600 text-[12px] font-semibold text-white hover:bg-emerald-600/90">
          <PhoneCall className="h-4 w-4" />
          Dial Pad
        </Button>
      }
    >
      <div className="flex flex-col gap-2">
        {rows.map((r) => (
          <div
            key={r.name}
            className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-card px-3 py-2"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-[11px] font-semibold text-foreground">
                {r.initials}
              </div>
              <div className="text-sm font-semibold text-foreground">{r.name}</div>
            </div>
            <PhoneCall className="h-4 w-4 text-muted-foreground" />
          </div>
        ))}
      </div>
    </WidgetShell>
  );
}

