"use client";

import { useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { toast } from "sonner";

import sendEmail from "@/actions/send-email";
import { email, socials } from "@/lib/data";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const socialIcons = {
  LinkedIn: LinkedinIcon,
  GitHub: GithubIcon,
  X: XIcon,
} as const;

const fieldBase =
  "peer w-full rounded-2xl border border-input bg-background px-4 pt-6 pb-2 text-base outline-none transition placeholder-transparent focus:border-brand focus:ring-4 focus:ring-brand/15 disabled:opacity-50";

const labelBase =
  "pointer-events-none absolute left-4 top-4 origin-left text-base text-muted-foreground transition-all peer-focus:top-2 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs";

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy email");
    }
  };

  const onSubmit = async (formData: FormData) => {
    setSending(true);
    setSent(false);
    try {
      const res = await sendEmail(formData);
      if (!res || ("error" in res && res.error)) {
        toast.error(
          res && "error" in res && res.error
            ? String(res.error)
            : "Something went wrong"
        );
        return;
      }
      formRef.current?.reset();
      setMessage("");
      setSent(true);
      toast.success("Message sent successfully!");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="mx-auto flex max-w-xl flex-col gap-y-8">
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-base font-medium transition hover:bg-muted">
          <Mail className="size-4 text-brand" />
          {email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground">
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <form
        ref={formRef}
        action={onSubmit}
        className="flex flex-col gap-4 rounded-[2rem] bg-card p-6 sm:p-10">
        <div className="relative">
          <input
            id="senderEmail"
            type="email"
            name="senderEmail"
            placeholder="Your email"
            autoComplete="email"
            maxLength={50}
            required
            disabled={sending}
            className={cn(fieldBase, "h-14")}
          />
          <label htmlFor="senderEmail" className={labelBase}>
            Your email
          </label>
        </div>

        <div className="relative">
          <input
            id="subject"
            type="text"
            name="subject"
            placeholder="Subject"
            maxLength={100}
            required
            disabled={sending}
            className={cn(fieldBase, "h-14")}
          />
          <label htmlFor="subject" className={labelBase}>
            Subject
          </label>
        </div>

        <div className="relative">
          <textarea
            id="message"
            name="message"
            placeholder="Message"
            rows={5}
            maxLength={500}
            required
            disabled={sending}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={cn(fieldBase, "min-h-36 resize-none")}
          />
          <label htmlFor="message" className={labelBase}>
            Message
          </label>
          <span
            aria-live="polite"
            className="absolute right-4 bottom-3 text-xs text-muted-foreground tabular-nums">
            {message.length}/500
          </span>
        </div>

        <button
          type="submit"
          disabled={sending}
          className="mt-2 h-12 w-full rounded-full bg-brand text-base font-medium text-white transition dark:text-black hover:opacity-90 focus-visible:ring-4 focus-visible:ring-brand/30 focus-visible:outline-none disabled:opacity-60">
          {sending ? "Sending…" : "Send message"}
        </button>

        <div className="flex items-center justify-center gap-4 text-sm">
          {sent ? (
            <p role="status" className="inline-flex items-center gap-1.5 text-brand">
              <Check className="size-4" /> Sent. I&apos;ll reply soon.
            </p>
          ) : (
            <button
              type="reset"
              onClick={() => setMessage("")}
              disabled={sending}
              className="text-brand underline underline-offset-4 hover:opacity-80 disabled:opacity-50">
              Clear
            </button>
          )}
        </div>
      </form>

      <ul className="flex items-center justify-center gap-3">
        {socials.map((s) => {
          const Icon = socialIcons[s.name];
          return (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="flex size-11 items-center justify-center rounded-full bg-card text-lg text-muted-foreground transition hover:text-foreground">
                <Icon />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Contact;
