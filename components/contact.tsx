"use client";

import { useState } from "react";
import { Copy, Send } from "lucide-react";
import { toast } from "sonner";

import sendEmail from "@/actions/send-email";
import { email } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const [sending, setSending] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.success("Email copied to clipboard");
    } catch {
      toast.error("Couldn't copy email");
    }
  };

  const onSubmit = async (formData: FormData) => {
    setSending(true);
    try {
      const res = await sendEmail(formData);
      if (!res || ("error" in res && res.error)) {
        const message =
          res && "error" in res && res.error
            ? String(res.error)
            : "Something went wrong";
        toast.error(message);
        return;
      }
      toast.success("Message sent successfully!");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="mx-auto flex max-w-xl flex-col gap-y-6">
      <p className="text-center text-base text-muted-foreground">
        Email me at{" "}
        <a
          className="font-semibold text-foreground underline underline-offset-4"
          href={`mailto:${email}`}>
          {email}
        </a>{" "}
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label="Copy email"
          onClick={copyEmail}>
          <Copy />
        </Button>
      </p>
      <Card className="rounded-[2rem] bg-card p-2 ring-0 sm:p-4">
        <CardContent>
          <form action={onSubmit} className="flex flex-col gap-4">
            <Input
              type="email"
              name="senderEmail"
              placeholder="Email"
              maxLength={50}
              required
              disabled={sending}
            />
            <Input
              type="text"
              name="subject"
              placeholder="Subject"
              maxLength={100}
              required
              disabled={sending}
            />
            <Textarea
              name="message"
              placeholder="Message"
              rows={4}
              maxLength={500}
              required
              disabled={sending}
            />
            <Button
              type="submit"
              size="lg"
              disabled={sending}
              className="h-11 w-full text-base">
              {sending ? "Sending..." : "Send"}
              <Send />
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
};

export default Contact;
