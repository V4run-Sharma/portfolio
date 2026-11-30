"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { MoonStar, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

const ThemeToggle = ({ className }: { className?: string }) => {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const { resolvedTheme, setTheme } = useTheme();

  if (!mounted) {
    return <div aria-hidden className={cn("size-7", className)} />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn("rounded-full", className)}>
      {isDark ? <Sun /> : <MoonStar />}
    </Button>
  );
};

export default ThemeToggle;
