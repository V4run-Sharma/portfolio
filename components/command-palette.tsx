"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons";
import {
  Copy,
  FileText,
  Moon,
  User,
  Briefcase,
  FolderGit2,
  Mail,
  Home,
} from "lucide-react";

import {
  Command as CommandRoot,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { email, links, resumeUrl, socials } from "@/lib/data";

export const OPEN_PALETTE_EVENT = "open-command-palette";

const sectionIcons = {
  Home,
  About: User,
  Experience: Briefcase,
  Projects: FolderGit2,
  Contact: Mail,
} as const;

const socialIcons = {
  LinkedIn: LinkedinIcon,
  GitHub: GithubIcon,
  X: XIcon,
} as const;

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  const run = useCallback((fn: () => void) => {
    setOpen(false);
    fn();
  }, []);

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandRoot>
      <CommandInput placeholder="Jump to a section or run an action..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          {links.map((link) => {
            const Icon = sectionIcons[link.name];
            return (
              <CommandItem
                key={link.href}
                value={`go ${link.name}`}
                onSelect={() => run(() => router.push(link.href, { scroll: false }))}>
                <Icon />
                {link.name}
              </CommandItem>
            );
          })}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem
            value="toggle theme dark light"
            onSelect={() =>
              run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))
            }>
            <Moon />
            Toggle theme
          </CommandItem>
          <CommandItem
            value="copy email"
            onSelect={() =>
              run(() => {
                navigator.clipboard
                  .writeText(email)
                  .then(() => toast.success("Email copied to clipboard"))
                  .catch(() => toast.error("Couldn't copy email"));
              })
            }>
            <Copy />
            Copy email
            <CommandShortcut>{email}</CommandShortcut>
          </CommandItem>
          <CommandItem
            value="open resume pdf"
            onSelect={() => run(() => window.open(resumeUrl, "_blank"))}>
            <FileText />
            Open resume
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Links">
          {socials.map((s) => {
            const Icon = socialIcons[s.name];
            return (
              <CommandItem
                key={s.name}
                value={`open ${s.name}`}
                onSelect={() => run(() => window.open(s.href, "_blank"))}>
                <Icon />
                {s.name}
              </CommandItem>
            );
          })}
        </CommandGroup>
      </CommandList>
      </CommandRoot>
    </CommandDialog>
  );
}
