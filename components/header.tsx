"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command } from "lucide-react";

import { links } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import ThemeToggle from "@/components/theme-toggle";
import MobileMenu from "@/components/mobile-menu";
import { OPEN_PALETTE_EVENT } from "@/components/command-palette";

export default function Header() {
  const pathname = usePathname();
  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-b border-border/60">
      <div className="mx-auto grid h-12 max-w-5xl grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
        <Link
          scroll={false}
          href="/"
          className="text-sm font-semibold tracking-tight"
          aria-label="Varun Sharma, home">
          Varun Sharma
        </Link>

        <nav className="hidden sm:block">
          <ul className="flex items-center gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
          scroll={false}
                  href={link.href}
                  aria-current={active(link.href) ? "page" : undefined}
                  className={cn(
                    "flex h-12 items-center px-5 text-sm transition-colors hover:text-foreground",
                    active(link.href)
                      ? "font-medium text-foreground"
                      : "text-muted-foreground"
                  )}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <span className="sm:hidden" />

        <div className="flex items-center justify-end gap-0.5">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="hidden sm:inline-flex"
                  aria-label="Open command palette"
                  onClick={() =>
                    window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))
                  }
                />
              }>
              <Command />
            </TooltipTrigger>
            <TooltipContent>Search · ⌘K</TooltipContent>
          </Tooltip>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
