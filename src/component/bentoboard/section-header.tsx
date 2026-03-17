"use client";

import type { ReactNode } from "react";

import { Separator } from "@/component/ui/separator";

export function SectionHeader({
  title,
  right,
}: {
  title: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-3 mt-8">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground">
          {title}
        </div>
        {right}
      </div>
      <div className="mt-2">
        <Separator className="bg-border/70" />
      </div>
    </div>
  );
}

