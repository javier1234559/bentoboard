"use client";

import type { ReactNode } from "react";

import { cn } from "@/utils/cn";
import { Card } from "@/component/ui/card";

export function WidgetShell({
  className,
  header,
  children,
  footer,
}: {
  className?: string;
  header: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <Card
      className={cn(
        "flex h-full flex-col shadow-[0_1px_1px_rgba(16,24,40,0.02),0_4px_12px_rgba(16,24,40,0.03)]",
        className
      )}
    >
      <div className="flex items-center justify-between px-4 pt-4">{header}</div>
      <div className="flex min-h-0 flex-1 flex-col px-4 pb-4 pt-3">
        {children}
      </div>
      {footer ? <div className="px-4 pb-4">{footer}</div> : null}
    </Card>
  );
}

