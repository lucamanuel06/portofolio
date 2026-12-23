"use client";

import { useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendContactMessage } from "@/lib/email";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

function validate(v: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!v.name) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) errors.email = "Enter an email address like name@example.com.";
  if (!v.message) errors.message = "Write a message.";
  return errors;
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.current || status === "sending") return;
    const data = new FormData(form.current);
    const get = (key: Field) => String(data.get(key) ?? "").trim();
    const values = { name: get("name"), email: get("email"), message: get("message") };

    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      setStatus("idle");
      form.current.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const { error } = await sendContactMessage(values);
      if (error) throw new Error(error);
      form.current?.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const props = (name: Field) => ({
    id: name,
    name,
    className: "text-base aria-[invalid=true]:border-red-500 md:text-sm",
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: Field) =>
    errors[name] ? <p id={`${name}-error`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors[name]}</p> : null;

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="grid gap-5">
      <div>
        <Label htmlFor="name" className="mb-2 block">Name</Label>
        <Input {...props("name")} type="text" autoComplete="name" />
        {error("name")}
      </div>
      <div>
        <Label htmlFor="email" className="mb-2 block">Email</Label>
        <Input {...props("email")} type="email" autoComplete="email" spellCheck={false} />
        {error("email")}
      </div>
      <div>
        <Label htmlFor="message" className="mb-2 block">Message</Label>
        <Textarea
          {...props("message")}
          rows={6}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) form.current?.requestSubmit();
          }}
        />
        {error("message")}
      </div>
      <Button type="submit" disabled={status === "sending"} className="h-11 sm:h-9 justify-self-start">
        {status === "sending" ? <LoaderCircle aria-hidden className="animate-spin" /> : null}
        Send message
      </Button>
      <p aria-live="polite" className="text-sm empty:-mt-5">
        {status === "sent" ? "Message sent. I’ll reply by email." : null}
        {status === "failed" ? (
          <>
            Your message wasn’t sent. Try again, or email{" "}
            <a href="mailto:info@lucamanuel.dev" className="underline underline-offset-4">info@lucamanuel.dev</a>.
          </>
        ) : null}
      </p>
    </form>
  );
}
