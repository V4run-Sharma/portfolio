import Link from "next/link";

import {email, links, socials} from "@/lib/data";

const Footer = () => (
  <footer className="border-t bg-card">
    <div className="mx-auto max-w-5xl px-5 py-8 text-center text-xs text-muted-foreground sm:px-8">
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 border-b pb-6">
        {links.map((l) => (
          <Link scroll={false} key={l.href} href={l.href} className="hover:text-foreground">
            {l.name}
          </Link>
        ))}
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
        <a href={`mailto:${email}`} className="hover:text-foreground">
          Email
        </a>
      </div>
      <p className="pt-6">
        Copyright &copy; {new Date().getFullYear()} Varun Sharma. All rights
        reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
