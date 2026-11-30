"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Drawer } from "vaul";
import { Command, Menu } from "lucide-react";

import { links, socials } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { OPEN_PALETTE_EVENT } from "@/components/command-palette";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="sm:hidden">
      <Drawer.Root open={open} onOpenChange={setOpen}>
        <Drawer.Trigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu">
            <Menu />
          </Button>
        </Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-50 bg-black/40" />
          <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 flex flex-col rounded-t-2xl border-t bg-background p-4 pb-8 outline-none">
            <div className="mx-auto mb-4 h-1.5 w-12 shrink-0 rounded-full bg-muted" />
            <Drawer.Title className="sr-only">Navigation</Drawer.Title>
            <Drawer.Description className="sr-only">
              Go to a page
            </Drawer.Description>
            <nav>
              <ul className="flex flex-col gap-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
          scroll={false}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block rounded-lg px-3 py-3 text-base font-medium text-muted-foreground transition-colors",
                        active(link.href) && "bg-accent text-accent-foreground"
                      )}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-4 flex items-center justify-between border-t pt-4">
              <div className="flex gap-4 text-sm text-muted-foreground">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground">
                    {s.name}
                  </a>
                ))}
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open command palette"
                onClick={() => {
                  setOpen(false);
                  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
                }}>
                <Command />
              </Button>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
};

export default MobileMenu;
