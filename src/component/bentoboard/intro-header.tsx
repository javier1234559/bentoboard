"use client";

import { Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";

import { Avatar, AvatarFallback } from "@/component/ui/avatar";
import { Button } from "@/component/ui/button";
import { Input } from "@/component/ui/input";

export function BentoIntroHeader() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted] = useState(true);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <div className="flex items-start justify-between gap-6">
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          BentoOps
        </div>
        <h1 className="mt-2 text-[28px] font-semibold leading-[34px] tracking-[-0.03em] text-foreground">
          Good morning, Alex.
        </h1>
        <p className="mt-1 text-[15px] leading-[22px] tracking-[-0.01em] text-muted-foreground">
          Here is your daily operation summary.
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Command..."
            className="h-9 w-[260px] rounded-full bg-card pl-9 pr-16 text-sm shadow-sm placeholder:text-muted-foreground/80"
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
            ⌘K
          </span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="h-9 w-9 rounded-full border border-border bg-card shadow-sm hover:bg-muted"
        >
          {mounted ? (
            resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Moon className="h-4 w-4 text-muted-foreground" />
            )
          ) : (
            <span className="h-4 w-4" aria-hidden />
          )}
        </Button>

        <Avatar className="h-9 w-9">
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}

